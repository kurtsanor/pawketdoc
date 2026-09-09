import { Appointment } from "../appointment/appointment.types.js";
import { BaseRecord } from "../record/record.types.js";

export type PetOwnerAnalytics = {
  totalPets: number;
  dueSoonCount: number;
  recentRecords: BaseRecord[];
  upcomingAppointments: Appointment[];
};
