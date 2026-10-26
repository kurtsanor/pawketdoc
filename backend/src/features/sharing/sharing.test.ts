import { describe, expect, it } from "vitest";
import { assertId, httpError } from "./sharing.policy.js";
import {
  searchVerifiedVetsSchema,
  sharingAccessParamsSchema,
  sharingPetParamsSchema,
  sharingTokenParamsSchema,
} from "./sharing.schema.js";

describe("sharing feature", () => {
  it("validates all sharing parameter methods", () => {
    const id = "507f1f77bcf86cd799439011";
    expect(sharingPetParamsSchema.safeParse({ petId: id }).success).toBe(true);
    expect(sharingAccessParamsSchema.safeParse({ petId: id, vetId: id }).success).toBe(true);
    expect(sharingTokenParamsSchema.safeParse({ token: "a".repeat(64) }).success).toBe(true);
    expect(searchVerifiedVetsSchema.parse({}).q).toBe("");
  });

  it("provides consistent policy errors for invalid IDs", () => {
    expect(() => assertId("invalid")).toThrow("Invalid ID");
    expect(httpError(403, "Forbidden")).toMatchObject({ status: 403, message: "Forbidden" });
  });
});
