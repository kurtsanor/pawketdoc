import { Appointment } from "../appointment/appointment.types.js";
import { BaseRecord } from "../record/record.types.js";

export type PetOwnerAnalytics = {
  totalPets: number;
  dueSoonCount: number;
  recentRecords: BaseRecord[];
  upcomingAppointments: (Pick<Appointment, "title" | "dateTime" | "_id"> & {
    pet: { _id: string; name: string; photoUrl: string };
  })[];
};

export type LguAnalytics = {
  location: string;
  totalPets: number;
  totalOwners: number;
  newPetsThisMonth: number;
  vaccinatedPets: number;
  totalRecords: number;
  species: { name: string; total: number; vaccinated: number }[];
  vaccineBreakdown: { name: string; vaccinated: number }[];
  recordsByType: { type: string; count: number }[];
};
