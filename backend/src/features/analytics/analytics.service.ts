import { inject, injectable } from "tsyringe";
import { PetService } from "../pet/pet.service.js";
import { AppointmentService } from "../appointment/appointment.service.js";
import { RecordService } from "../record/record.service.js";
import { PetOwnerAnalytics } from "./analytics.types.js";

@injectable()
export class AnalyticsService {
  constructor(
    @inject(PetService) private petService: PetService,
    @inject(AppointmentService) private appointmentService: AppointmentService,
    @inject(RecordService) private recordService: RecordService,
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
}
