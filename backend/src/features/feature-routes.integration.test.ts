import request from "supertest";
import { describe, expect, it } from "vitest";
import app from "../app.js";

describe("feature route integration", () => {
  it("keeps the health contract persistent", async () => {
    const response = await request(app).get("/health");
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ status: "ok" });
  });

  it.each([
    "/api/auth/me", "/api/pets", "/api/records", "/api/users",
    "/api/appointments/pets/507f1f77bcf86cd799439011",
    "/api/documents/pet/507f1f77bcf86cd799439011",
    "/api/access/pets/507f1f77bcf86cd799439011",
    "/api/analytics/pet-owner", "/api/audit-logs", "/api/exports/pets",
    "/api/vaccines",
  ])("rejects unauthenticated feature access: %s", async (path) => {
    const response = await request(app).get(path);
    expect(response.status).toBe(401);
    expect(response.body).toEqual({ error: "Unauthorized" });
  });
});
