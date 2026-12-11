import { describe, it, expect } from "vitest";
import request from "supertest";

import app from "../app.js";

describe("Health API", () => {
  it("should return 200 when the API is running", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe(
      "JobFlow API is running"
    );
    expect(response.body.timestamp).toBeDefined();
  });

  it("should return 404 for an unknown route", async () => {
    const response = await request(app).get("/api/invalid");

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
  });

  it("should return 400 for malformed JSON", async () => {
    const response = await request(app)
      .post("/api/health")
      .set("Content-Type", "application/json")
      .send('{"invalid":');

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });
});