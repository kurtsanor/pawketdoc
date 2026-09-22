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
  totalPets: number;
  vaccinatedPets: number;
  unvaccinatedPets: number;
  coverageRate: number;
  vaccineBreakdown: {
    name: string;
    vaccinated: number;
    total: number;
    rate: number;
  }[];
  speciesBreakdown: {
    species: string;
    total: number;
    vaccinated: number;
    unvaccinated: number;
  }[];
};
