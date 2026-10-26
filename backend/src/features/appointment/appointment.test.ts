import { describe, expect, it, vi } from "vitest";
import { AppointmentService } from "./appointment.service.js";
import { beforeEach } from "vitest";
import { Types } from "mongoose";

import { PetService } from "../pet/pet.service.js";
import { AuditLogService } from "../audit-log/audit-log.service.js";

describe("appointment feature", () => {
  it("rejects creating an appointment for a missing pet", async () => {
    const service = new AppointmentService(
      { findById: vi.fn().mockResolvedValue(null) } as never,
      {} as never,
    );
    await expect(
      service.create(
        {
          petId: "pet",
          date: "2026-12-01",
          time: "10:00",
          reason: "Checkup",
        } as never,
        { userId: "owner" } as never,
      ),
    ).rejects.toThrow("Pet not found");
  });

  it("rejects listing appointments when the requester does not own the pet", async () => {
    const service = new AppointmentService(
      {
        findById: vi
          .fn()
          .mockResolvedValue({ userId: { toString: () => "owner" } }),
      } as never,
      {} as never,
    );
    await expect(service.findAllByPetId("pet", "other")).rejects.toThrow();
  });
});

const mocks = vi.hoisted(() => ({
  appointmentSave: vi.fn(),
  appointmentToObject: vi.fn(),
  appointmentFind: vi.fn(),
  appointmentAggregate: vi.fn(),
  petFindById: vi.fn(),
  writeAuditLog: vi.fn(),
  auditAction: vi.fn((action: string) => action),
}));

// Mock AppointmentModel.
// The constructor is mocked because create() uses `new AppointmentModel()`.
vi.mock("./appointment.model.js", () => ({
  AppointmentModel: Object.assign(
    vi.fn(function (this: any, data: Record<string, unknown>) {
      Object.assign(this, data);
      this.save = mocks.appointmentSave;
      this.toObject = mocks.appointmentToObject;
    }),
    {
      find: mocks.appointmentFind,
      aggregate: mocks.appointmentAggregate,
    },
  ),
}));

// Mock PetService's underlying model.
vi.mock("../pet/pet.model.js", () => ({
  PetModel: {
    findById: mocks.petFindById,
  },
}));

// Mock audit logging helpers.
vi.mock("../audit-log/audit-log.helper.js", () => ({
  auditAction: mocks.auditAction,
  writeAuditLog: mocks.writeAuditLog,
}));

describe("AppointmentService", () => {
  let service: AppointmentService;

  const petId = "507f1f77bcf86cd799439011";
  const ownerId = "507f1f77bcf86cd799439012";
  const appointmentId = "507f1f77bcf86cd799439013";

  const actor = {
    userId: ownerId,
    role: "OWNER",
  } as any;

  beforeEach(() => {
    vi.clearAllMocks();

    // PetService is mocked through its model dependency.
    // Its findById method is configured in the constructor below.
    service = new AppointmentService(
      {
        findById: mocks.petFindById,
      } as unknown as PetService,
      {} as AuditLogService,
    );
  });

  // ==========================================
  // CREATE APPOINTMENT
  // ==========================================

  describe("create()", () => {
    const payload = {
      petId,
      title: "Veterinary Checkup",
      date: "2026-11-15",
      time: "09:30",
      clinic: "Happy Paws Veterinary Clinic",
      notes: "Annual checkup",
    };

    const savedAppointment = {
      _id: appointmentId,
      petId,
      title: "Veterinary Checkup",
      dateTime: new Date("2026-11-15T01:30:00.000Z"),
      clinic: "Happy Paws Veterinary Clinic",
      notes: "Annual checkup",
      toObject: () => ({
        _id: appointmentId,
        petId,
        title: "Veterinary Checkup",
        dateTime: new Date("2026-11-15T01:30:00.000Z"),
        clinic: "Happy Paws Veterinary Clinic",
        notes: "Annual checkup",
      }),
    };

    it("should create an appointment for the pet owner", async () => {
      mocks.petFindById.mockResolvedValue({
        _id: petId,
        userId: {
          toString: () => ownerId,
        },
      });

      mocks.appointmentSave.mockResolvedValue(savedAppointment);

      mocks.appointmentToObject.mockReturnValue(savedAppointment.toObject());

      const result = await service.create(payload as any, actor);

      expect(result).toEqual(savedAppointment);

      expect(mocks.petFindById).toHaveBeenCalledWith(petId);

      expect(mocks.appointmentSave).toHaveBeenCalled();

      expect(mocks.writeAuditLog).toHaveBeenCalledWith(
        expect.anything(),
        actor,
        "CREATE",
        "Appointment",
        appointmentId,
        {
          newValues: savedAppointment.toObject(),
        },
      );
    });

    it("should convert the Philippine date and time to the correct UTC date", async () => {
      mocks.petFindById.mockResolvedValue({
        _id: petId,
        userId: {
          toString: () => ownerId,
        },
      });

      mocks.appointmentSave.mockResolvedValue(savedAppointment);

      const result = await service.create(payload as any, actor);

      // November 15, 2026 at 9:30 AM Philippine time
      // is November 15, 2026 at 1:30 AM UTC.
      expect(result.dateTime).toEqual(new Date("2026-11-15T01:30:00.000Z"));
    });

    it("should throw an error if the pet does not exist", async () => {
      mocks.petFindById.mockResolvedValue(null);

      await expect(service.create(payload as any, actor)).rejects.toThrow(
        "Pet not found",
      );

      expect(mocks.appointmentSave).not.toHaveBeenCalled();
      expect(mocks.writeAuditLog).not.toHaveBeenCalled();
    });

    it("should reject appointment creation by a non-owner", async () => {
      mocks.petFindById.mockResolvedValue({
        _id: petId,
        userId: {
          toString: () => "507f1f77bcf86cd799439099",
        },
      });

      await expect(service.create(payload as any, actor)).rejects.toThrow(
        "Forbidden: You do not have permission to create an appointment for this pet",
      );

      expect(mocks.appointmentSave).not.toHaveBeenCalled();
      expect(mocks.writeAuditLog).not.toHaveBeenCalled();
    });

    it("should write an audit log after successfully saving the appointment", async () => {
      mocks.petFindById.mockResolvedValue({
        _id: petId,
        userId: {
          toString: () => ownerId,
        },
      });

      mocks.appointmentSave.mockResolvedValue(savedAppointment);

      mocks.appointmentToObject.mockReturnValue(savedAppointment.toObject());

      await service.create(payload as any, actor);

      expect(mocks.auditAction).toHaveBeenCalledWith("CREATE");

      expect(mocks.writeAuditLog).toHaveBeenCalledTimes(1);
    });

    it("should propagate an error if saving the appointment fails", async () => {
      mocks.petFindById.mockResolvedValue({
        _id: petId,
        userId: {
          toString: () => ownerId,
        },
      });

      mocks.appointmentSave.mockRejectedValue(new Error("Database error"));

      await expect(service.create(payload as any, actor)).rejects.toThrow(
        "Database error",
      );

      expect(mocks.writeAuditLog).not.toHaveBeenCalled();
    });
  });

  // ==========================================
  // FIND ALL APPOINTMENTS BY PET ID
  // ==========================================

  describe("findAllByPetId()", () => {
    const appointments = [
      {
        _id: appointmentId,
        petId,
        title: "Veterinary Checkup",
        dateTime: new Date("2026-11-15T01:30:00.000Z"),
      },
      {
        _id: "507f1f77bcf86cd799439014",
        petId,
        title: "Vaccination Appointment",
        dateTime: new Date("2026-12-01T02:00:00.000Z"),
      },
    ];

    it("should return all appointments belonging to the pet owner", async () => {
      mocks.petFindById.mockResolvedValue({
        _id: petId,
        userId: {
          toString: () => ownerId,
        },
      });

      mocks.appointmentFind.mockResolvedValue(appointments);

      const result = await service.findAllByPetId(petId, ownerId);

      expect(result).toEqual(appointments);

      expect(mocks.petFindById).toHaveBeenCalledWith(petId);

      expect(mocks.appointmentFind).toHaveBeenCalledWith({
        petId,
      });
    });

    it("should throw an error if the pet does not exist", async () => {
      mocks.petFindById.mockResolvedValue(null);

      await expect(service.findAllByPetId(petId, ownerId)).rejects.toThrow(
        "Pet not found",
      );

      expect(mocks.appointmentFind).not.toHaveBeenCalled();
    });

    it("should reject access by a non-owner", async () => {
      mocks.petFindById.mockResolvedValue({
        _id: petId,
        userId: {
          toString: () => "507f1f77bcf86cd799439099",
        },
      });

      await expect(service.findAllByPetId(petId, ownerId)).rejects.toThrow(
        "Forbidden: You do not have permission to access this pet's appointments",
      );

      expect(mocks.appointmentFind).not.toHaveBeenCalled();
    });

    it("should return an empty array if the pet has no appointments", async () => {
      mocks.petFindById.mockResolvedValue({
        _id: petId,
        userId: {
          toString: () => ownerId,
        },
      });

      mocks.appointmentFind.mockResolvedValue([]);

      const result = await service.findAllByPetId(petId, ownerId);

      expect(result).toEqual([]);
    });

    it("should propagate errors from the appointment model", async () => {
      mocks.petFindById.mockResolvedValue({
        _id: petId,
        userId: {
          toString: () => ownerId,
        },
      });

      mocks.appointmentFind.mockRejectedValue(new Error("Database error"));

      await expect(service.findAllByPetId(petId, ownerId)).rejects.toThrow(
        "Database error",
      );
    });
  });

  // ==========================================
  // FIND INCOMING APPOINTMENTS BY USER ID
  // ==========================================

  describe("findIncomingByUserId()", () => {
    const userId = ownerId;

    const incomingAppointments = [
      {
        _id: appointmentId,
        title: "Veterinary Checkup",
        dateTime: new Date("2026-11-15T01:30:00.000Z"),
        pet: {
          _id: petId,
          name: "Mikado",
          photoUrl: "https://example.com/mikado.jpg",
        },
      },
    ];

    it("should return incoming appointments with pet details", async () => {
      mocks.appointmentAggregate.mockResolvedValue(incomingAppointments);

      const result = await service.findIncomingByUserId(userId);

      expect(result).toEqual(incomingAppointments);

      expect(mocks.appointmentAggregate).toHaveBeenCalledTimes(1);

      const pipeline = mocks.appointmentAggregate.mock.calls[0]![0];

      expect(pipeline).toHaveLength(5);

      expect(pipeline[0]).toEqual({
        $lookup: {
          from: "pets",
          localField: "petId",
          foreignField: "_id",
          as: "pet",
        },
      });

      expect(pipeline[1]).toEqual({
        $unwind: "$pet",
      });

      expect(pipeline[2].$match["pet.userId"]).toEqual(
        new Types.ObjectId(userId),
      );

      expect(pipeline[2].$match.dateTime.$gte).toBeInstanceOf(Date);

      expect(pipeline[3]).toEqual({
        $sort: {
          dateTime: -1,
        },
      });

      expect(pipeline[4]).toEqual({
        $project: {
          _id: 1,
          title: 1,
          dateTime: 1,
          pet: {
            _id: 1,
            name: 1,
            photoUrl: 1,
          },
        },
      });
    });

    it("should return an empty array when no incoming appointments exist", async () => {
      mocks.appointmentAggregate.mockResolvedValue([]);

      const result = await service.findIncomingByUserId(userId);

      expect(result).toEqual([]);
    });

    it("should propagate errors from the aggregation query", async () => {
      mocks.appointmentAggregate.mockRejectedValue(
        new Error("Aggregation failed"),
      );

      await expect(service.findIncomingByUserId(userId)).rejects.toThrow(
        "Aggregation failed",
      );
    });
  });
});
