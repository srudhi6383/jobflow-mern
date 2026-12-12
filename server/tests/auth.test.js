import {
  describe,
  it,
  expect,
  beforeAll,
  afterAll,
  beforeEach,
  vi,
} from "vitest";

import request from "supertest";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import app from "../app.js";
import User from "../models/User.js";


const testUser = {
  name: "Test User",
  email: "test@example.com",
  password: "JobFlow@123",
};

const registerUser = (client, data = testUser) => {
  return client
    .post("/api/auth/register")
    .set("X-JobFlow-Request", "true")
    .send(data);
};

const loginUser = (client, data) => {
  return client
    .post("/api/auth/login")
    .set("X-JobFlow-Request", "true")
    .send(data);
};

beforeAll(async () => {
  vi.stubEnv("NODE_ENV", "test");

  vi.stubEnv(
    "JWT_SECRET",
    "jobflow-test-secret-not-for-production-123456789"
  );

  const testUri = process.env.MONGO_TEST_URI;

  if (!testUri) {
    throw new Error(
      "MONGO_TEST_URI is required for integration tests"
    );
  }

  if (testUri === process.env.MONGO_URI) {
    throw new Error(
      "Test database URI must differ from development database URI"
    );
  }

  await mongoose.connect(testUri, {
    dbName: "jobflow_test",
    serverSelectionTimeoutMS: 15000,
  });

  if (mongoose.connection.name !== "jobflow_test") {
    await mongoose.disconnect();

    throw new Error(
      "Unsafe database connection: expected jobflow_test"
    );
  }

  await User.init();
}, 60000);

beforeEach(async () => {
  if (
    mongoose.connection.readyState !== 1 ||
    mongoose.connection.name !== "jobflow_test"
  ) {
    throw new Error(
      "Refusing to delete data outside the test database"
    );
  }

  await User.deleteMany({});
});

afterAll(async () => {
  try {
    if (
      mongoose.connection.readyState === 1 &&
      mongoose.connection.name === "jobflow_test"
    ) {
      await User.deleteMany({});
    }
  } finally {
    try {
      await mongoose.disconnect();
    } finally {
      vi.unstubAllEnvs();
    }
  }
}, 30000);

describe("Authentication API", () => {
  it("should register a new user securely", async () => {
    const response = await registerUser(request(app));

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.email).toBe(testUser.email);
    expect(response.body.data.password).toBeUndefined();

    const cookie = response.headers["set-cookie"][0];

    expect(cookie).toContain("jobflow_token=");
    expect(cookie).toContain("HttpOnly");
    expect(cookie).toContain("SameSite=Lax");

    const user = await User.findOne({
      email: testUser.email,
    }).select("+password");

    expect(user.password).not.toBe(testUser.password);

    expect(
      await bcrypt.compare(
        testUser.password,
        user.password
      )
    ).toBe(true);
  });

  it("should reject duplicate email registration", async () => {
    await registerUser(request(app));

    const response = await registerUser(request(app));

    expect(response.status).toBe(409);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toContain("email");
  });

  it("should reject an invalid email", async () => {
    const response = await registerUser(request(app), {
      ...testUser,
      email: "invalid-email",
    });

    expect(response.status).toBe(400);
  });

  it("should reject a short password", async () => {
    const response = await registerUser(request(app), {
      ...testUser,
      password: "123",
    });

    expect(response.status).toBe(400);
  });

  it("should reject passwords exceeding 72 bytes", async () => {
    const response = await registerUser(request(app), {
      ...testUser,
      password: "a".repeat(73),
    });

    expect(response.status).toBe(400);
  });

  it("should login with valid credentials", async () => {
    await registerUser(request(app));

    const response = await loginUser(request(app), {
      email: testUser.email,
      password: testUser.password,
    });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.password).toBeUndefined();
    expect(response.headers["set-cookie"]).toBeDefined();
  });

  it("should return generic errors for invalid credentials", async () => {
    await registerUser(request(app));

    const wrongPassword = await loginUser(request(app), {
      email: testUser.email,
      password: "WrongPassword123",
    });

    const wrongEmail = await loginUser(request(app), {
      email: "unknown@example.com",
      password: "WrongPassword123",
    });

    expect(wrongPassword.status).toBe(401);
    expect(wrongEmail.status).toBe(401);

    expect(wrongPassword.body.message).toBe(
      wrongEmail.body.message
    );
  });

  it("should reject unauthenticated requests", async () => {
    const response = await request(app)
      .get("/api/auth/me");

    expect(response.status).toBe(401);
    expect(response.body.message).toBe(
      "Authentication required"
    );
  });

  it("should retrieve the authenticated user", async () => {
    const agent = request.agent(app);

    await registerUser(agent);

    const response = await agent.get("/api/auth/me");

    expect(response.status).toBe(200);
    expect(response.body.data.email).toBe(testUser.email);
    expect(response.body.data.password).toBeUndefined();
  });

  it("should reject an invalid JWT", async () => {
    const response = await request(app)
      .get("/api/auth/me")
      .set("Cookie", "jobflow_token=invalid-token");

    expect(response.status).toBe(401);
  });

  it("should reject an expired JWT", async () => {
    const token = jwt.sign(
      {
        sub: new mongoose.Types.ObjectId().toString(),
      },
      process.env.JWT_SECRET,
      {
        expiresIn: -1,
        algorithm: "HS256",
        issuer: "jobflow",
        audience: "jobflow-client",
      }
    );

    const response = await request(app)
      .get("/api/auth/me")
      .set("Cookie", `jobflow_token=${token}`);

    expect(response.status).toBe(401);
    expect(response.body.message).toContain("expired");
  });

  it("should reject tokens belonging to deleted users", async () => {
    const agent = request.agent(app);

    await registerUser(agent);

    await User.deleteOne({
      email: testUser.email,
    });

    const response = await agent.get("/api/auth/me");

    expect(response.status).toBe(401);
    expect(response.body.message).toBe(
      "User account no longer exists"
    );
  });

  it("should logout and clear authentication", async () => {
    const agent = request.agent(app);

    await registerUser(agent);

    const logoutResponse = await agent
      .post("/api/auth/logout")
      .set("X-JobFlow-Request", "true");

    expect(logoutResponse.status).toBe(200);

    const response = await agent.get("/api/auth/me");

    expect(response.status).toBe(401);
  });

  it("should reject requests without the CSRF header", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send(testUser);

    expect(response.status).toBe(403);
  });

  it("should reject requests from disallowed origins", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .set("Origin", "https://untrusted.example")
      .set("X-JobFlow-Request", "true")
      .send(testUser);

    expect(response.status).toBe(403);
  });
});