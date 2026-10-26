import { describe, expect, it } from "vitest";
import { addRecordSchema } from "./vet.schema.js";
import { VetService } from "./vet.service.js";

describe("veterinarian feature", () => {
  it("validates veterinarian record methods", () => {
    expect(addRecordSchema.safeParse({
      type: "Observation", title: "Observation", recordDate: "2026-01-01",
      notes: "Notes", symptoms: "None", category: "Other",
    }).success).toBe(true);
  });

  it("exposes each veterinarian service method", () => {
    const service = new VetService();
    expect(typeof service.getSharedPets).toBe("function");
    expect(typeof service.searchSharedPets).toBe("function");
    expect(typeof service.getRecordsForPet).toBe("function");
    expect(typeof service.addRecordForPet).toBe("function");
  });
});
