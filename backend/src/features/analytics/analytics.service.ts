import { inject, injectable } from "tsyringe";
import { PetService } from "../pet/pet.service.js";
import { AppointmentService } from "../appointment/appointment.service.js";
import { RecordService } from "../record/record.service.js";
import { UserService } from "../user/user.service.js";
import { LguAnalytics, PetOwnerAnalytics } from "./analytics.types.js";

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
   * Gets aggregate analytics for the pets registered within an LGU's location.
   * @param userId the ID of the LGU user
   * @returns a promise that resolves to the analytics data
   */
  async getLguAnalytics(userId: string): Promise<LguAnalytics> {
    const lgu = await this.userService.findById(userId);
    if (!lgu) {
      throw new Error("LGU account not found.");
    }

    // Pets are counted under the LGU where their owner is registered
    const ownerIds = await this.userService.findOwnerIdsByLocation(
      lgu.location,
    );
    const pets = await this.petService.findByOwnerIds(ownerIds);
    const petIds = pets.map((pet) => pet._id);

    const [vaccinatedPetIds, vaccineBreakdown, recordsByType] =
      await Promise.all([
        this.recordService.findVaccinatedPetIds(petIds),
        this.recordService.countVaccinesForPetIds(petIds),
        this.recordService.countByTypeForPetIds(petIds),
      ]);

    const vaccinated = new Set(vaccinatedPetIds.map((id) => id.toString()));

    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const species = ["Dog", "Cat"].map((name) => {
      const speciesPets = pets.filter((pet) => pet.species === name);
      return {
        name,
        total: speciesPets.length,
        vaccinated: speciesPets.filter((pet) =>
          vaccinated.has(pet._id.toString()),
        ).length,
      };
    });

    return {
      location: lgu.location,
      totalPets: pets.length,
      totalOwners: ownerIds.length,
      newPetsThisMonth: pets.filter((pet) => pet.createdAt >= startOfMonth)
        .length,
      vaccinatedPets: vaccinated.size,
      totalRecords: recordsByType.reduce((sum, item) => sum + item.count, 0),
      species,
      vaccineBreakdown,
      recordsByType,
    };
  }
}
