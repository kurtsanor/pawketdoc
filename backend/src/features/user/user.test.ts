import { describe, expect, it } from "vitest";
import { createUserSchema, userQuerySchema } from "./user.schema.js";

describe("user feature", () => {
  it("validates user creation roles and pagination methods", () => {
    expect(createUserSchema.safeParse({
      role: "OWNER", email: "owner@example.com", firstName: "A", lastName: "Owner", location: "Manila",
    }).success).toBe(true);
    expect(createUserSchema.safeParse({ role: "OWNER", email: "invalid" }).success).toBe(false);
    expect(userQuerySchema.parse({ page: "2", limit: "10" })).toMatchObject({ page: 2, limit: 10 });
  });
});
