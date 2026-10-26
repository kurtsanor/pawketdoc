import { describe, expect, it } from "vitest";
import { createManufacturerSchema } from "./manufacturer/manufacturer.schema.js";
import { createVaccineSchema, updateVaccineSchema, vaccineQuerySchema } from "./vaccine.schema.js";

describe("vaccines feature", () => {
  it("validates vaccine and manufacturer methods", () => {
    const id = "507f1f77bcf86cd799439011";
    expect(createManufacturerSchema.safeParse({ manufacturerName: "Acme" }).success).toBe(true);
    expect(createVaccineSchema.safeParse({
      vaccineName: "Rabies", manufacturerIds: [id], species: "Dog",
    }).success).toBe(true);
    expect(updateVaccineSchema.safeParse({}).success).toBe(false);
    expect(vaccineQuerySchema.safeParse({ species: "Bird" }).success).toBe(false);
  });
});
