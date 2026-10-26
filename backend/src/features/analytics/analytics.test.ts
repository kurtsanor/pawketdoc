import { beforeEach, describe, expect, it, vi } from "vitest";

import { PetService } from "../pet/pet.service.js";
import { AppointmentService } from "../appointment/appointment.service.js";
import { RecordService } from "../record/record.service.js";
import { UserService } from "../user/user.service.js";
import { AnalyticsService } from "./analytics.service.js";

describe("analytics feature", () => {
  it("aggregates owner analytics through its dependent services", async () => {
    const service = new AnalyticsService(
      { countByOwnerId: vi.fn().mockResolvedValue(2) } as never,
      { findIncomingByUserId: vi.fn().mockResolvedValue([]) } as never,
      {
        countByTypeAndNextDueDateGreaterThan: vi.fn().mockResolvedValue(3),
        findRecentsByOwnerId: vi.fn().mockResolvedValue([]),
      } as never,
      { findById: vi.fn() } as never,
    );
    const result = await service.getPetOwnerAnalytics("owner-id");
    expect(result).toBeDefined();
    expect(result).toMatchObject({ totalPets: 2 });
  });

  it("rejects analytics requests for a missing LGU", async () => {
    const service = new AnalyticsService(
      {} as never,
      {} as never,
      {} as never,
      { findById: vi.fn().mockResolvedValue(null) } as never,
    );
    await expect(service.getLguAnalytics("missing")).rejects.toThrow(
      "LGU user not found",
    );
  });
});

const mocks = vi.hoisted(() => ({
  petCountByOwnerId: vi.fn(),
  appointmentFindIncomingByUserId: vi.fn(),
  recordCountByTypeAndNextDueDateGreaterThan: vi.fn(),
  recordFindRecentsByOwnerId: vi.fn(),
  userFindById: vi.fn(),
  petAggregate: vi.fn(),
  recordAggregate: vi.fn(),
  recordDistinct: vi.fn(),
}));

// Mock PetModel
vi.mock("../pet/pet.model.js", () => ({
  PetModel: {
    aggregate: mocks.petAggregate,
  },
}));

// Mock RecordModel
vi.mock("../record/record.model.js", () => ({
  RecordModel: {
    aggregate: mocks.recordAggregate,
    distinct: mocks.recordDistinct,
  },
}));

describe("AnalyticsService", () => {
  let service: AnalyticsService;

  beforeEach(() => {
    vi.clearAllMocks();

    // Create the service with mocked dependencies.
    service = new AnalyticsService(
      {
        countByOwnerId: mocks.petCountByOwnerId,
      } as unknown as PetService,

      {
        findIncomingByUserId: mocks.appointmentFindIncomingByUserId,
      } as unknown as AppointmentService,

      {
        countByTypeAndNextDueDateGreaterThan:
          mocks.recordCountByTypeAndNextDueDateGreaterThan,
        findRecentsByOwnerId: mocks.recordFindRecentsByOwnerId,
      } as unknown as RecordService,

      {
        findById: mocks.userFindById,
      } as unknown as UserService,
    );
  });

  // ==========================================
  // PET OWNER ANALYTICS
  // ==========================================

  describe("getPetOwnerAnalytics()", () => {
    const userId = "owner123";

    it("should return pet owner analytics", async () => {
      const recentRecords = [
        {
          _id: "record123",
          title: "Rabies Vaccination",
          type: "Vaccination",
        },
      ];

      const upcomingAppointments = [
        {
          _id: "appointment123",
          title: "Veterinary Checkup",
        },
      ];

      mocks.petCountByOwnerId.mockResolvedValue(3);
      mocks.recordCountByTypeAndNextDueDateGreaterThan.mockResolvedValue(2);
      mocks.recordFindRecentsByOwnerId.mockResolvedValue(recentRecords);
      mocks.appointmentFindIncomingByUserId.mockResolvedValue(
        upcomingAppointments,
      );

      const result = await service.getPetOwnerAnalytics(userId);

      expect(result).toEqual({
        totalPets: 3,
        dueSoonCount: 2,
        recentRecords,
        upcomingAppointments,
      });

      expect(mocks.petCountByOwnerId).toHaveBeenCalledWith(userId);

      expect(
        mocks.recordCountByTypeAndNextDueDateGreaterThan,
      ).toHaveBeenCalledWith(userId, "Vaccination", expect.any(Date));

      expect(mocks.recordFindRecentsByOwnerId).toHaveBeenCalledWith(userId);

      expect(mocks.appointmentFindIncomingByUserId).toHaveBeenCalledWith(
        userId,
      );
    });

    it("should return empty analytics when the owner has no data", async () => {
      mocks.petCountByOwnerId.mockResolvedValue(0);

      mocks.recordCountByTypeAndNextDueDateGreaterThan.mockResolvedValue(0);

      mocks.recordFindRecentsByOwnerId.mockResolvedValue([]);

      mocks.appointmentFindIncomingByUserId.mockResolvedValue([]);

      const result = await service.getPetOwnerAnalytics(userId);

      expect(result).toEqual({
        totalPets: 0,
        dueSoonCount: 0,
        recentRecords: [],
        upcomingAppointments: [],
      });
    });

    it("should propagate errors from dependent services", async () => {
      mocks.petCountByOwnerId.mockRejectedValue(new Error("Database error"));

      mocks.recordCountByTypeAndNextDueDateGreaterThan.mockResolvedValue(0);
      mocks.recordFindRecentsByOwnerId.mockResolvedValue([]);
      mocks.appointmentFindIncomingByUserId.mockResolvedValue([]);

      await expect(service.getPetOwnerAnalytics(userId)).rejects.toThrow(
        "Database error",
      );
    });
  });

  // ==========================================
  // LGU ANALYTICS
  // ==========================================

  describe("getLguAnalytics()", () => {
    const lguId = "lgu123";

    const lgu = {
      _id: lguId,
      location: "Bacolod City",
    };

    it("should calculate LGU vaccination and species analytics", async () => {
      // The LGU user's location.
      mocks.userFindById.mockResolvedValue(lgu);

      // First PetModel.aggregate(): find pets belonging to owners
      // in the LGU's location.
      mocks.petAggregate.mockResolvedValueOnce([
        { _id: "pet1" },
        { _id: "pet2" },
        { _id: "pet3" },
        { _id: "pet4" },
      ]);

      // Second PetModel.aggregate(): count pets by species.
      mocks.petAggregate.mockResolvedValueOnce([
        { _id: "Cat", total: 2 },
        { _id: "Dog", total: 2 },
      ]);

      // First RecordModel.aggregate(): vaccine breakdown.
      mocks.recordAggregate.mockResolvedValueOnce([
        {
          _id: "Rabies",
          petIds: ["pet1", "pet2", "pet3"],
        },
        {
          _id: "5-in-1",
          petIds: ["pet1", "pet2"],
        },
      ]);

      // Second RecordModel.aggregate(): vaccinated pets by species.
      mocks.recordAggregate.mockResolvedValueOnce([
        {
          _id: "Cat",
          petIds: ["pet1"],
        },
        {
          _id: "Dog",
          petIds: ["pet2", "pet3"],
        },
      ]);

      // Distinct vaccinated pet IDs.
      mocks.recordDistinct.mockResolvedValue(["pet1", "pet2", "pet3"]);

      const result = await service.getLguAnalytics(lguId);

      expect(result).toEqual({
        totalPets: 4,
        vaccinatedPets: 3,
        unvaccinatedPets: 1,
        coverageRate: 75,

        vaccineBreakdown: [
          {
            name: "Rabies",
            vaccinated: 3,
            total: 4,
            rate: 75,
          },
          {
            name: "5-in-1",
            vaccinated: 2,
            total: 4,
            rate: 50,
          },
        ],

        speciesBreakdown: [
          {
            species: "Cat",
            total: 2,
            vaccinated: 1,
            unvaccinated: 1,
          },
          {
            species: "Dog",
            total: 2,
            vaccinated: 2,
            unvaccinated: 0,
          },
        ],
      });

      expect(mocks.userFindById).toHaveBeenCalledWith(lguId);

      expect(mocks.petAggregate).toHaveBeenCalledTimes(2);
      expect(mocks.recordAggregate).toHaveBeenCalledTimes(2);

      expect(mocks.recordDistinct).toHaveBeenCalledWith("petId", {
        type: "Vaccination",
        petId: {
          $in: ["pet1", "pet2", "pet3", "pet4"],
        },
      });
    });

    it("should throw an error if the LGU user does not exist", async () => {
      mocks.userFindById.mockResolvedValue(null);

      await expect(service.getLguAnalytics(lguId)).rejects.toThrow(
        "LGU user not found",
      );

      expect(mocks.petAggregate).not.toHaveBeenCalled();
      expect(mocks.recordAggregate).not.toHaveBeenCalled();
      expect(mocks.recordDistinct).not.toHaveBeenCalled();
    });

    it("should return zero coverage when the LGU has no pets", async () => {
      mocks.userFindById.mockResolvedValue(lgu);

      // No pets found in the LGU's location.
      mocks.petAggregate.mockResolvedValueOnce([]);

      // No species totals.
      mocks.petAggregate.mockResolvedValueOnce([]);

      // No vaccine totals.
      mocks.recordAggregate.mockResolvedValueOnce([]);

      // No vaccinated pets by species.
      mocks.recordAggregate.mockResolvedValueOnce([]);

      // No vaccinated pet IDs.
      mocks.recordDistinct.mockResolvedValue([]);

      const result = await service.getLguAnalytics(lguId);

      expect(result).toEqual({
        totalPets: 0,
        vaccinatedPets: 0,
        unvaccinatedPets: 0,
        coverageRate: 0,
        vaccineBreakdown: [],
        speciesBreakdown: [],
      });
    });

    it("should calculate zero coverage when no pets have vaccinations", async () => {
      mocks.userFindById.mockResolvedValue(lgu);

      mocks.petAggregate.mockResolvedValueOnce([
        { _id: "pet1" },
        { _id: "pet2" },
      ]);

      mocks.petAggregate.mockResolvedValueOnce([
        { _id: "Cat", total: 1 },
        { _id: "Dog", total: 1 },
      ]);

      mocks.recordAggregate.mockResolvedValueOnce([]);
      mocks.recordAggregate.mockResolvedValueOnce([]);

      mocks.recordDistinct.mockResolvedValue([]);

      const result = await service.getLguAnalytics(lguId);

      expect(result.totalPets).toBe(2);
      expect(result.vaccinatedPets).toBe(0);
      expect(result.unvaccinatedPets).toBe(2);
      expect(result.coverageRate).toBe(0);

      expect(result.speciesBreakdown).toEqual([
        {
          species: "Cat",
          total: 1,
          vaccinated: 0,
          unvaccinated: 1,
        },
        {
          species: "Dog",
          total: 1,
          vaccinated: 0,
          unvaccinated: 1,
        },
      ]);
    });

    it("should report 100 percent coverage when all pets are vaccinated", async () => {
      mocks.userFindById.mockResolvedValue(lgu);

      mocks.petAggregate.mockResolvedValueOnce([
        { _id: "pet1" },
        { _id: "pet2" },
      ]);

      mocks.petAggregate.mockResolvedValueOnce([{ _id: "Dog", total: 2 }]);

      mocks.recordAggregate.mockResolvedValueOnce([
        {
          _id: "Rabies",
          petIds: ["pet1", "pet2"],
        },
      ]);

      mocks.recordAggregate.mockResolvedValueOnce([
        {
          _id: "Dog",
          petIds: ["pet1", "pet2"],
        },
      ]);

      mocks.recordDistinct.mockResolvedValue(["pet1", "pet2"]);

      const result = await service.getLguAnalytics(lguId);

      expect(result.totalPets).toBe(2);
      expect(result.vaccinatedPets).toBe(2);
      expect(result.unvaccinatedPets).toBe(0);
      expect(result.coverageRate).toBe(100);

      expect(result.vaccineBreakdown[0]).toEqual({
        name: "Rabies",
        vaccinated: 2,
        total: 2,
        rate: 100,
      });
    });

    it("should report zero vaccinated pets for a species without vaccination records", async () => {
      mocks.userFindById.mockResolvedValue(lgu);

      mocks.petAggregate.mockResolvedValueOnce([
        { _id: "pet1" },
        { _id: "pet2" },
      ]);

      mocks.petAggregate.mockResolvedValueOnce([
        { _id: "Cat", total: 1 },
        { _id: "Dog", total: 1 },
      ]);

      mocks.recordAggregate.mockResolvedValueOnce([
        {
          _id: "Rabies",
          petIds: ["pet1"],
        },
      ]);

      // Only cats have vaccination records.
      mocks.recordAggregate.mockResolvedValueOnce([
        {
          _id: "Cat",
          petIds: ["pet1"],
        },
      ]);

      mocks.recordDistinct.mockResolvedValue(["pet1"]);

      const result = await service.getLguAnalytics(lguId);

      expect(result.speciesBreakdown).toEqual([
        {
          species: "Cat",
          total: 1,
          vaccinated: 1,
          unvaccinated: 0,
        },
        {
          species: "Dog",
          total: 1,
          vaccinated: 0,
          unvaccinated: 1,
        },
      ]);
    });

    it("should propagate errors from the user service", async () => {
      mocks.userFindById.mockRejectedValue(new Error("Database error"));

      await expect(service.getLguAnalytics(lguId)).rejects.toThrow(
        "Database error",
      );

      expect(mocks.petAggregate).not.toHaveBeenCalled();
    });
  });
});
