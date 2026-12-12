import {
  describe,
  it,
  expect,
  beforeAll,
  beforeEach,
  afterAll,
  vi,
} from "vitest";

import request from "supertest";
import mongoose from "mongoose";

import app from "../app.js";
import User from "../models/User.js";
import Application from "../models/Application.js";

let userA;
let userB;

const demoApplication = {
  company: "Frigga Cloud",
  position: "Software Developer Intern",
  location: "Remote",
  jobType: "Internship",
  workMode: "Remote",
  status: "Assessment",
  priority: "High",
  salary: "30000 INR/month",
  source: "LinkedIn",
};

const register = (agent, data) =>
  agent
    .post("/api/auth/register")
    .set("X-JobFlow-Request", "true")
    .send(data);

const createApplication = (
  agent,
  data = demoApplication
) =>
  agent
    .post("/api/applications")
    .set("X-JobFlow-Request", "true")
    .send(data);

const updateApplication = (agent, id, data) =>
  agent
    .patch(`/api/applications/${id}`)
    .set("X-JobFlow-Request", "true")
    .send(data);

const deleteApplication = (agent, id) =>
  agent
    .delete(`/api/applications/${id}`)
    .set("X-JobFlow-Request", "true");

const assertTestDatabase = () => {
  if (
    mongoose.connection.readyState !== 1 ||
    mongoose.connection.name !== "jobflow_test"
  ) {
    throw new Error(
      "Refusing to modify data outside jobflow_test"
    );
  }
};

beforeAll(async () => {
  vi.stubEnv("NODE_ENV", "test");

  vi.stubEnv(
    "JWT_SECRET",
    "jobflow-test-secret-not-for-production-123456789"
  );

  const testUri = process.env.MONGO_TEST_URI;

  if (!testUri) {
    throw new Error("MONGO_TEST_URI is required");
  }

  if (testUri === process.env.MONGO_URI) {
    throw new Error(
      "Test and development database URIs must differ"
    );
  }

  await mongoose.connect(testUri, {
    dbName: "jobflow_test",
    serverSelectionTimeoutMS: 15000,
  });

  assertTestDatabase();

  await Promise.all([
    User.init(),
    Application.init(),
  ]);

  await Application.deleteMany({});
  await User.deleteMany({});

  userA = request.agent(app);
  userB = request.agent(app);

  const responseA = await register(userA, {
    name: "Application Test User A",
    email: "application-a@example.com",
    password: "JobFlow@123",
  });

  const responseB = await register(userB, {
    name: "Application Test User B",
    email: "application-b@example.com",
    password: "JobFlow@456",
  });

  expect(responseA.status).toBe(201);
  expect(responseB.status).toBe(201);
}, 60000);

beforeEach(async () => {
  assertTestDatabase();
  await Application.deleteMany({});
});

afterAll(async () => {
  try {
    if (
      mongoose.connection.readyState === 1 &&
      mongoose.connection.name === "jobflow_test"
    ) {
      await Application.deleteMany({});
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

describe("Application CRUD API", () => {
  // Test 1
  it("should create an application", async () => {
    const response = await createApplication(userA);

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);

    expect(response.body.data.company)
      .toBe("Frigga Cloud");

    expect(response.body.data.status)
      .toBe("Assessment");

    expect(response.body.data._id).toBeDefined();
  });

  // Test 2
  it("should reject missing company", async () => {
    const response = await createApplication(
      userA,
      {
        position: "Developer",
      }
    );

    expect(response.status).toBe(400);
  });

  // Test 3
  it("should reject missing position", async () => {
    const response = await createApplication(
      userA,
      {
        company: "Demo Company",
      }
    );

    expect(response.status).toBe(400);
  });

  // Test 4
  it("should reject an invalid status", async () => {
    const response = await createApplication(
      userA,
      {
        ...demoApplication,
        status: "Invalid",
      }
    );

    expect(response.status).toBe(400);
  });

  // Test 5
  it("should reject an invalid job URL", async () => {
    const response = await createApplication(
      userA,
      {
        ...demoApplication,
        jobUrl: "invalid-url",
      }
    );

    expect(response.status).toBe(400);
  });

  // Test 6
  it("should retrieve all applications", async () => {
    await createApplication(userA);

    const response = await userA.get(
      "/api/applications"
    );

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.pagination.total).toBe(1);
  });

  // Test 7
  it("should retrieve a single application", async () => {
    const created = await createApplication(userA);

    const id = created.body.data._id;

    const response = await userA.get(
      `/api/applications/${id}`
    );

    expect(response.status).toBe(200);
    expect(response.body.data._id).toBe(id);
  });

  // Test 8
  it("should update an application", async () => {
    const created = await createApplication(userA);

    const response = await updateApplication(
      userA,
      created.body.data._id,
      {
        company: "Updated Company",
        status: "Interview",
        notes: "Interview scheduled",
      }
    );

    expect(response.status).toBe(200);

    expect(response.body.data.company)
      .toBe("Updated Company");

    expect(response.body.data.status)
      .toBe("Interview");

    expect(response.body.data.notes)
      .toBe("Interview scheduled");
  });

  // Test 9
  it("should reject an invalid update", async () => {
    const created = await createApplication(userA);

    const response = await updateApplication(
      userA,
      created.body.data._id,
      {
        status: "Invalid",
      }
    );

    expect(response.status).toBe(400);
  });

  // Test 10
  it("should delete an application", async () => {
    const created = await createApplication(userA);

    const id = created.body.data._id;

    const response = await deleteApplication(
      userA,
      id
    );

    expect(response.status).toBe(200);

    const deleted = await userA.get(
      `/api/applications/${id}`
    );

    expect(deleted.status).toBe(404);
  });

  // Test 11
  it("should reject an invalid application ID", async () => {
    const response = await userA.get(
      "/api/applications/invalid-id"
    );

    expect(response.status).toBe(400);
  });

  // Test 12
  it("should return 404 for a nonexistent application", async () => {
    const id = new mongoose.Types.ObjectId();

    const response = await userA.get(
      `/api/applications/${id}`
    );

    expect(response.status).toBe(404);
  });
});

describe("Search, filtering and pagination", () => {
  const seedApplications = async () => {
    const records = [
      demoApplication,
      {
        ...demoApplication,
        company: "Alpha Technologies",
        position: "React Developer",
        status: "Applied",
        priority: "Medium",
        workMode: "Hybrid",
      },
      {
        ...demoApplication,
        company: "Zenith Solutions",
        position: "Frontend Developer",
        status: "Interview",
        priority: "High",
        workMode: "On-site",
      },
    ];

    for (const record of records) {
      const response = await createApplication(
        userA,
        record
      );

      expect(response.status).toBe(201);
    }
  };

  // Test 13
  it("should search applications by company", async () => {
    await seedApplications();

    const response = await userA.get(
      "/api/applications?search=frigga"
    );

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);

    expect(response.body.data[0].company)
      .toBe("Frigga Cloud");
  });

  // Test 14
  it("should search applications by position", async () => {
    await seedApplications();

    const response = await userA.get(
      "/api/applications?search=React"
    );

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);

    expect(response.body.data[0].position)
      .toBe("React Developer");
  });

  // Test 15
  it("should filter by status", async () => {
    await seedApplications();

    const response = await userA.get(
      "/api/applications?status=Interview"
    );

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);

    expect(response.body.data[0].status)
      .toBe("Interview");
  });

  // Test 16
  it("should filter by priority", async () => {
    await seedApplications();

    const response = await userA.get(
      "/api/applications?priority=High"
    );

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(2);
  });

  // Test 17
  it("should filter by work mode", async () => {
    await seedApplications();

    const response = await userA.get(
      "/api/applications?workMode=Remote"
    );

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);

    expect(response.body.data[0].workMode)
      .toBe("Remote");
  });

  // Test 18
  it("should sort applications alphabetically", async () => {
    await seedApplications();

    const response = await userA.get(
      "/api/applications?sortBy=company&sortOrder=asc"
    );

    expect(response.status).toBe(200);

    const companies = response.body.data.map(
      (application) => application.company
    );

    expect(companies).toEqual([
      "Alpha Technologies",
      "Frigga Cloud",
      "Zenith Solutions",
    ]);
  });

  // Test 19
  it("should paginate applications", async () => {
    await seedApplications();

    const response = await userA.get(
      "/api/applications?page=1&limit=2"
    );

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(2);

    expect(response.body.pagination).toMatchObject({
      page: 1,
      limit: 2,
      total: 3,
      totalPages: 2,
      hasNextPage: true,
      hasPrevPage: false,
    });
  });

  // Test 20
  it("should reject invalid pagination", async () => {
    const response = await userA.get(
      "/api/applications?page=0&limit=500"
    );

    expect(response.status).toBe(400);
  });

  // Test 21
  it("should support combined filters", async () => {
    await seedApplications();

    const response = await userA.get(
      "/api/applications?status=Interview&priority=High"
    );

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);

    expect(response.body.data[0].company)
      .toBe("Zenith Solutions");
  });
});

describe("Application security", () => {
  // Test 22
  it("should reject unauthenticated access", async () => {
    const response = await request(app).get(
      "/api/applications"
    );

    expect(response.status).toBe(401);
  });

  // Test 23
  it("should prevent viewing another user's application", async () => {
    const created = await createApplication(userA);

    const response = await userB.get(
      `/api/applications/${created.body.data._id}`
    );

    expect(response.status).toBe(404);
  });

  // Test 24
  it("should prevent updating another user's application", async () => {
    const created = await createApplication(userA);

    const id = created.body.data._id;

    const response = await updateApplication(
      userB,
      id,
      {
        status: "Rejected",
      }
    );

    expect(response.status).toBe(404);

    const original = await userA.get(
      `/api/applications/${id}`
    );

    expect(original.status).toBe(200);

    expect(original.body.data.status)
      .toBe("Assessment");
  });

  // Test 25
  it("should prevent deleting another user's application", async () => {
    const created = await createApplication(userA);

    const id = created.body.data._id;

    const response = await deleteApplication(
      userB,
      id
    );

    expect(response.status).toBe(404);

    const original = await userA.get(
      `/api/applications/${id}`
    );

    expect(original.status).toBe(200);
  });

  // Test 26
  it("should return only the authenticated user's applications", async () => {
    await createApplication(userA);

    await createApplication(userB, {
      ...demoApplication,
      company: "User B Company",
    });

    const response = await userB.get(
      "/api/applications"
    );

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);

    expect(response.body.data[0].company)
      .toBe("User B Company");
  });

  // Test 27
  it("should prevent ownership manipulation", async () => {
    const me = await userB.get("/api/auth/me");

    expect(me.status).toBe(200);

    const response = await createApplication(
      userA,
      {
        ...demoApplication,
        user: me.body.data.id,
      }
    );

    expect(response.status).toBe(201);

    expect(response.body.data.user)
      .not.toBe(me.body.data.id);

    const owner = await userA.get("/api/auth/me");

    expect(response.body.data.user)
      .toBe(owner.body.data.id);
  });

  // Test 28
  it("should reject requests without the CSRF header", async () => {
    const response = await userA
      .post("/api/applications")
      .send(demoApplication);

    expect(response.status).toBe(403);
  });

  // Test 29
  it("should clear previously scheduled dates", async () => {
  const created = await createApplication(userA, {
    ...demoApplication,
    interviewDate: new Date().toISOString(),
    followUpDate: new Date().toISOString(),
  });

  expect(created.status).toBe(201);

  const response = await updateApplication(
    userA,
    created.body.data._id,
    {
      interviewDate: null,
      followUpDate: null,
    }
  );

  expect(response.status).toBe(200);
  expect(response.body.data.interviewDate).toBeNull();
  expect(response.body.data.followUpDate).toBeNull();

  const stored = await userA.get(
    `/api/applications/${created.body.data._id}`
  );

  expect(stored.status).toBe(200);
  expect(stored.body.data.interviewDate).toBeNull();
  expect(stored.body.data.followUpDate).toBeNull();
});

});