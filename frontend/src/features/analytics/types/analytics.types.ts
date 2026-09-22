import type { Appointment } from "@/features/appointment/types/appointment.types";
import type { Pet } from "@/features/pet/types/pet.types";

export type PetOwnerAnalytics = {
  totalPets: number;
  dueSoonCount: number;
  recentRecords: {
    _id: string;
    title: string;
    type: string;
    recordDate: string;
    pet: Pick<Pet, "_id" | "name" | "photoUrl">;
  }[];
  upcomingAppointments: (Pick<Appointment, "_id" | "title" | "dateTime"> & {
    pet: Pick<Pet, "_id" | "name" | "photoUrl">;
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
