import { inject, injectable } from "tsyringe";
import { PetService } from "../pet/pet.service.js";
import { AppointmentService } from "../appointment/appointment.service.js";
import { RecordService } from "../record/record.service.js";
import { RecordModel } from "../record/record.model.js";
import { PetModel } from "../pet/pet.model.js";
import { PetOwnerAnalytics, LguAnalytics } from "./analytics.types.js";
import { UserService } from "../user/user.service.js";

@injectable()
export class AnalyticsService {
  constructor(
    @inject(PetService) private petService: PetService,
    @inject(AppointmentService) private appointmentService: AppointmentService,
    @inject(RecordService) private recordService: RecordService,
    @inject(UserService) private userService: UserService,
  ) {}

  /**
   * Gets analytics for a pet owner.
   * @param userId the ID of the user
   * @returns a promise that resolves to the analytics data
   */
  async getPetOwnerAnalytics(userId: string): Promise<PetOwnerAnalytics> {
    const [totalPets, dueSoonCount, recentRecords, upcomingAppointments] =
      await Promise.all([
        this.petService.countByOwnerId(userId),
        this.recordService.countByTypeAndNextDueDateGreaterThan(
          userId,
          "Vaccination",
          new Date(),
        ),
        this.recordService.findRecentsByOwnerId(userId),
        this.appointmentService.findIncomingByUserId(userId),
      ]);

    return {
      totalPets,
      dueSoonCount,
      recentRecords,
      upcomingAppointments,
    };
  }

  /**
   * Gets analytics for the LGU dashboard.
   * @returns a promise that resolves to the LGU analytics data
   */
  async getLguAnalytics(userId: string): Promise<LguAnalytics> {
    const lgu = await this.userService.findById(userId);
    if (!lgu) {
      throw new Error("LGU user not found");
    }

    const petsInLocation = await PetModel.aggregate<{ _id: string }>([
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "owner",
        },
      },
      { $unwind: "$owner" },
      { $match: { "owner.location": lgu.location } },
      { $project: { _id: 1 } },
    ]);
    const petIds = petsInLocation.map((pet) => pet._id);

    const [speciesTotals, vaccineTotals, vaccinatedBySpecies] =
      await Promise.all([
        PetModel.aggregate<{ _id: string; total: number }>([
          { $match: { _id: { $in: petIds } } },
          { $group: { _id: "$species", total: { $sum: 1 } } },
          { $sort: { _id: 1 } },
        ]),
        RecordModel.aggregate<{ _id: string; petIds: string[] }>([
          { $match: { type: "Vaccination", petId: { $in: petIds } } },
          {
            $group: {
              _id: "$vaccineName",
              petIds: { $addToSet: "$petId" },
            },
          },
          { $project: { _id: 1, petIds: 1 } },
          { $sort: { _id: 1 } },
        ]),
        RecordModel.aggregate<{ _id: string; petIds: string[] }>([
          { $match: { type: "Vaccination", petId: { $in: petIds } } },
          {
            $lookup: {
              from: "pets",
              localField: "petId",
              foreignField: "_id",
              as: "pet",
            },
          },
          { $unwind: "$pet" },
          {
            $group: {
              _id: "$pet.species",
              petIds: { $addToSet: "$petId" },
            },
          },
        ]),
      ]);

    const vaccinatedPets = await RecordModel.distinct("petId", {
      type: "Vaccination",
      petId: { $in: petIds },
    });
    const totalPets = petIds.length;
    const vaccinatedPetCount = vaccinatedPets.length;
    const speciesVaccinated = new Map(
      vaccinatedBySpecies.map((item) => [item._id, item.petIds.length]),
    );

    return {
      totalPets,
      vaccinatedPets: vaccinatedPetCount,
      unvaccinatedPets: Math.max(totalPets - vaccinatedPetCount, 0),
      coverageRate: this.toRate(vaccinatedPetCount, totalPets),
      vaccineBreakdown: vaccineTotals.map((item) => {
        const vaccinated = item.petIds.length;
        return {
          name: item._id,
          vaccinated,
          total: totalPets,
          rate: this.toRate(vaccinated, totalPets),
        };
      }),
      speciesBreakdown: speciesTotals.map((item) => {
        const vaccinated = speciesVaccinated.get(item._id) ?? 0;
        return {
          species: item._id,
          total: item.total,
          vaccinated,
          unvaccinated: Math.max(item.total - vaccinated, 0),
        };
      }),
    };
  }

  /**
   * Converts a value into a rounded percentage without dividing by zero.
   */
  private toRate(value: number, total: number) {
    return total === 0 ? 0 : Math.round((value / total) * 100);
  }
}
