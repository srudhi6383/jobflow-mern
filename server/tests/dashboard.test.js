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

const createApplication = (agent, data) =>
  agent
    .post("/api/applications")
    .set("X-JobFlow-Request", "true")
    .send({
      company: "Demo Company",
      position: "React Developer",
      workMode: "Remote",
      ...data,
    });

const assertTestDatabase = () => {
  if (
    mongoose.connection.readyState !== 1 ||
    mongoose.connection.name !== "jobflow_test"
  ) {
    throw new Error("Unsafe test database connection");
  }
};

beforeAll(async () => {
  vi.stubEnv("NODE_ENV", "test");

  vi.stubEnv(
    "JWT_SECRET",
    "jobflow-test-secret-not-for-production-123456789"
  );

  const testUri = process.env.MONGO_TEST_URI;

  if (!testUri || testUri === process.env.MONGO_URI) {
    throw new Error("Invalid test database configuration");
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

  const responseA = await userA
    .post("/api/auth/register")
    .set("X-JobFlow-Request", "true")
    .send({
      name: "Dashboard User A",
      email: "dashboard-a@example.com",
      password: "JobFlow@123",
    });

  const responseB = await userB
    .post("/api/auth/register")
    .set("X-JobFlow-Request", "true")
    .send({
      name: "Dashboard User B",
      email: "dashboard-b@example.com",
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

describe("Dashboard Statistics API", () => {
  // Test 1
  it("should return empty dashboard statistics", async () => {
    const response = await userA.get(
      "/api/dashboard/stats"
    );

    expect(response.status).toBe(200);

    const data = response.body.data;

    expect(data.summary.totalApplications).toBe(0);
    expect(data.summary.active).toBe(0);
    expect(data.recentApplications).toEqual([]);
    expect(data.upcomingInterviews).toEqual([]);
    expect(data.upcomingFollowUps).toEqual([]);

    expect(data.monthlyApplications).toHaveLength(6);
  });

  // Test 2
  it("should calculate application status counts", async () => {
    for (const status of [
      "Applied",
      "Interview",
      "Offer",
      "Rejected",
    ]) {
      const created = await createApplication(
        userA,
        { status }
      );

      expect(created.status).toBe(201);
    }

    const response = await userA.get(
      "/api/dashboard/stats"
    );

    expect(response.status).toBe(200);

    expect(response.body.data.summary).toMatchObject({
      totalApplications: 4,
      applied: 1,
      interviews: 1,
      offers: 1,
      rejected: 1,
      active: 2,
    });

    expect(
      response.body.data.statusDistribution
    ).toHaveLength(7);
  });

  // Test 3
  it("should calculate work mode distribution", async () => {
    for (const workMode of [
      "Remote",
      "Remote",
      "Hybrid",
    ]) {
      const created = await createApplication(
        userA,
        { workMode }
      );

      expect(created.status).toBe(201);
    }

    const response = await userA.get(
      "/api/dashboard/stats"
    );

    expect(response.status).toBe(200);

    expect(
      response.body.data.workModeDistribution
    ).toEqual([
      { workMode: "Remote", count: 2 },
      { workMode: "Hybrid", count: 1 },
      { workMode: "On-site", count: 0 },
    ]);
  });

  // Test 4
  it("should calculate monthly application activity", async () => {
    const now = new Date();

    const created = await createApplication(
      userA,
      {
        status: "Applied",
        appliedDate: now.toISOString(),
      }
    );

    expect(created.status).toBe(201);

    const response = await userA.get(
      "/api/dashboard/stats"
    );

    expect(response.status).toBe(200);

    const months =
      response.body.data.monthlyApplications;

    const currentMonth = now
      .toISOString()
      .slice(0, 7);

    expect(months).toHaveLength(6);

    expect(
      months.find(
        (month) => month.month === currentMonth
      ).count
    ).toBe(1);
  });

  // Test 5
  it("should return upcoming interviews", async () => {
    const tomorrow = new Date(
      Date.now() + 24 * 60 * 60 * 1000
    );

    const created = await createApplication(
      userA,
      {
        company: "Interview Company",
        status: "Interview",
        interviewDate: tomorrow.toISOString(),
      }
    );

    expect(created.status).toBe(201);

    const response = await userA.get(
      "/api/dashboard/stats"
    );

    expect(response.status).toBe(200);

    const interviews =
      response.body.data.upcomingInterviews;

    expect(interviews).toHaveLength(1);

    expect(interviews[0].company)
      .toBe("Interview Company");
  });

  // Test 6
  it("should exclude past interviews", async () => {
    const yesterday = new Date(
      Date.now() - 24 * 60 * 60 * 1000
    );

    const created = await createApplication(
      userA,
      {
        status: "Interview",
        interviewDate: yesterday.toISOString(),
      }
    );

    expect(created.status).toBe(201);

    const response = await userA.get(
      "/api/dashboard/stats"
    );

    expect(response.status).toBe(200);

    expect(
      response.body.data.upcomingInterviews
    ).toHaveLength(0);
  });

  // Test 7
  it("should return upcoming follow-ups", async () => {
    const tomorrow = new Date(
      Date.now() + 24 * 60 * 60 * 1000
    );

    const created = await createApplication(
      userA,
      {
        status: "Applied",
        followUpDate: tomorrow.toISOString(),
      }
    );

    expect(created.status).toBe(201);

    const response = await userA.get(
      "/api/dashboard/stats"
    );

    expect(response.status).toBe(200);

    expect(
      response.body.data.upcomingFollowUps
    ).toHaveLength(1);
  });

  // Test 8
  it("should return recent applications", async () => {
    const created = await createApplication(
      userA,
      {
        company: "Recent Company",
      }
    );

    expect(created.status).toBe(201);

    const response = await userA.get(
      "/api/dashboard/stats"
    );

    expect(response.status).toBe(200);

    const recent =
      response.body.data.recentApplications;

    expect(recent).toHaveLength(1);

    expect(recent[0].company)
      .toBe("Recent Company");
  });

  // Test 9
  it("should isolate dashboard data between users", async () => {
    const created = await createApplication(
      userA,
      {
        status: "Interview",
        appliedDate: new Date().toISOString(),
        interviewDate: new Date(
          Date.now() + 86400000
        ).toISOString(),
        followUpDate: new Date(
          Date.now() + 86400000
        ).toISOString(),
      }
    );

    expect(created.status).toBe(201);

    const response = await userB.get(
      "/api/dashboard/stats"
    );

    expect(response.status).toBe(200);

    const data = response.body.data;

    expect(data.summary.totalApplications).toBe(0);
    expect(data.recentApplications).toEqual([]);
    expect(data.upcomingInterviews).toEqual([]);
    expect(data.upcomingFollowUps).toEqual([]);

    expect(
      data.statusDistribution.every(
        (item) => item.count === 0
      )
    ).toBe(true);

    expect(
      data.workModeDistribution.every(
        (item) => item.count === 0
      )
    ).toBe(true);

    expect(
      data.monthlyApplications.every(
        (item) => item.count === 0
      )
    ).toBe(true);
  });

  // Test 10
  it("should reject unauthenticated dashboard access", async () => {
    const response = await request(app).get(
      "/api/dashboard/stats"
    );

    expect(response.status).toBe(401);
  });

  // Test 11
  it("should include upcoming interviews regardless of active application stage", async () => {
    const tomorrow = new Date(
      Date.now() + 24 * 60 * 60 * 1000
    );

    const created = await createApplication(
      userA,
      {
        company: "Interview Test Company",
        position: "React Developer",
        status: "Applied",
        interviewDate: tomorrow.toISOString(),
      }
    );

    expect(created.status).toBe(201);

    const response = await userA.get(
      "/api/dashboard/stats"
    );

    expect(response.status).toBe(200);

    const data = response.body.data;

    expect(data.upcomingInterviews).toHaveLength(1);

    expect(data.upcomingInterviews[0].company)
      .toBe("Interview Test Company");

    expect(data.upcomingInterviews[0].status)
      .toBe("Applied");

    expect(data.summary.interviews).toBe(0);

    expect(data.summary.applied).toBe(1);
  });

  // Test 12
  it("should exclude interviews for rejected and withdrawn applications", async () => {
    const tomorrow = new Date(
      Date.now() + 24 * 60 * 60 * 1000
    );

    for (const status of ["Rejected", "Withdrawn"]) {
      const created = await createApplication(
        userA,
        {
          company: `${status} Company`,
          position: "Frontend Developer",
          status,
          interviewDate: tomorrow.toISOString(),
        }
      );

      expect(created.status).toBe(201);
    }

    const response = await userA.get(
      "/api/dashboard/stats"
    );

    expect(response.status).toBe(200);

    const data = response.body.data;

    expect(data.summary.totalApplications).toBe(2);

    expect(data.summary.rejected).toBe(1);

    expect(data.summary.withdrawn).toBe(1);

    expect(data.upcomingInterviews).toHaveLength(0);
  });

  // Test 13
  it("should exclude follow-ups for rejected and withdrawn applications", async () => {
    const tomorrow = new Date(
      Date.now() + 24 * 60 * 60 * 1000
    );

    for (const status of ["Rejected", "Withdrawn"]) {
      const created = await createApplication(
        userA,
        {
          company: `${status} Follow-up Company`,
          position: "React Developer",
          status,
          followUpDate: tomorrow.toISOString(),
        }
      );

      expect(created.status).toBe(201);
    }

    const response = await userA.get(
      "/api/dashboard/stats"
    );

    expect(response.status).toBe(200);

    const data = response.body.data;

    expect(data.summary.totalApplications).toBe(2);

    expect(data.summary.rejected).toBe(1);

    expect(data.summary.withdrawn).toBe(1);

    expect(data.upcomingFollowUps).toHaveLength(0);
  });
});