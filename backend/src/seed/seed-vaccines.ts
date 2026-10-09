import { ManufacturerModel } from "../features/vaccines/manufacturer/manufacturer.model.js";
import { VaccineModel } from "../features/vaccines/vaccine.model.js";
import type { VaccineSpecies } from "../features/vaccines/vaccine.types.js";

type VaccineSeed = {
  vaccineName: string;
  species: VaccineSpecies;
  manufacturers: string[];
};

const vaccineSeeds: VaccineSeed[] = [
  {
    vaccineName: "Rabies",
    species: "Dog",
    manufacturers: [
      "MSD Animal Health",
      "Virbac",
      "Zoetis",
      "Boehringer Ingelheim Animal Health",
      "Bioveta",
      "HIPRA",
    ],
  },
  {
    vaccineName: "DHPPi (5-in-1)",
    species: "Dog",
    manufacturers: [
      "MSD Animal Health",
      "Virbac",
      "Zoetis",
      "Boehringer Ingelheim Animal Health",
      "Bioveta",
      "HIPRA",
    ],
  },
  {
    vaccineName: "DHPPi-L (6-in-1)",
    species: "Dog",
    manufacturers: [
      "MSD Animal Health",
      "Virbac",
      "Zoetis",
      "Boehringer Ingelheim Animal Health",
      "Bioveta",
    ],
  },
  {
    vaccineName: "DHPPi-L2 (7-in-1)",
    species: "Dog",
    manufacturers: ["Zoetis", "Bioveta", "Virbac"],
  },
  {
    vaccineName: "DHPPi-L2-CV (8-in-1)",
    species: "Dog",
    manufacturers: ["Zoetis", "Bioveta"],
  },
  {
    vaccineName: "DP (Distemper + Parvovirus)",
    species: "Dog",
    manufacturers: ["MSD Animal Health", "Virbac", "HIPRA", "Bioveta"],
  },
  {
    vaccineName: "Leptospirosis",
    species: "Dog",
    manufacturers: [
      "MSD Animal Health",
      "Virbac",
      "Zoetis",
      "Boehringer Ingelheim Animal Health",
      "Bioveta",
    ],
  },
  {
    vaccineName: "Bordetella (Kennel Cough)",
    species: "Dog",
    manufacturers: [
      "MSD Animal Health",
      "Zoetis",
      "Boehringer Ingelheim Animal Health",
    ],
  },
  {
    vaccineName: "Canine Influenza",
    species: "Dog",
    manufacturers: ["MSD Animal Health", "Zoetis"],
  },
  {
    vaccineName: "Canine Coronavirus",
    species: "Dog",
    manufacturers: ["Zoetis", "Bioveta"],
  },
  {
    vaccineName: "Rabies",
    species: "Cat",
    manufacturers: [
      "MSD Animal Health",
      "Virbac",
      "Zoetis",
      "Boehringer Ingelheim Animal Health",
      "Bioveta",
    ],
  },
  {
    vaccineName: "FVRCP (3-in-1)",
    species: "Cat",
    manufacturers: [
      "MSD Animal Health",
      "Virbac",
      "Zoetis",
      "Boehringer Ingelheim Animal Health",
      "Elanco Animal Health",
    ],
  },
  {
    vaccineName: "FVRCP + FeLV (4-in-1)",
    species: "Cat",
    manufacturers: [
      "Virbac",
      "Boehringer Ingelheim Animal Health",
      "Elanco Animal Health",
    ],
  },
  {
    vaccineName: "FeLV (Feline Leukemia)",
    species: "Cat",
    manufacturers: [
      "Virbac",
      "Zoetis",
      "Boehringer Ingelheim Animal Health",
      "Elanco Animal Health",
    ],
  },
  {
    vaccineName: "Bordetella",
    species: "Cat",
    manufacturers: ["Boehringer Ingelheim Animal Health"],
  },
  {
    vaccineName: "Chlamydia felis",
    species: "Cat",
    manufacturers: ["Zoetis", "Elanco Animal Health"],
  },
];

const manufacturerNames = [
  "MSD Animal Health",
  "Virbac",
  "Zoetis",
  "Boehringer Ingelheim Animal Health",
  "Bioveta",
  "HIPRA",
  "Elanco Animal Health",
];

/**
 * Seeds the vaccine catalog using upserts so it is safe to run on every startup.
 * Existing catalog entries are left as they are so changes made by the admin
 * (active status, manufacturers) are not overwritten on restart.
 */
export const seedVaccines = async (): Promise<void> => {
  const manufacturerOperations = manufacturerNames.map((manufacturerName) => ({
    updateOne: {
      filter: { manufacturerName },
      update: {
        $set: { manufacturerName },
        $setOnInsert: { isActive: true, isVerified: false },
      },
      upsert: true,
    },
  }));

  await ManufacturerModel.bulkWrite(manufacturerOperations);

  const manufacturers = await ManufacturerModel.find({
    manufacturerName: { $in: manufacturerNames },
  })
    .select("_id manufacturerName")
    .lean();

  const manufacturerIds = new Map(
    manufacturers.map((manufacturer) => [
      manufacturer.manufacturerName,
      manufacturer._id,
    ]),
  );

  const getManufacturerIds = (names: string[]) =>
    names.map((name) => {
      const manufacturerId = manufacturerIds.get(name);
      if (!manufacturerId) {
        throw new Error(`Manufacturer "${name}" was not found while seeding vaccines`);
      }
      return manufacturerId;
    });

  const vaccineOperations = vaccineSeeds.map(({ vaccineName, species, manufacturers: names }) => ({
    updateOne: {
      filter: { vaccineName, species },
      update: {
        $set: { vaccineName, species },
        $setOnInsert: {
          manufacturerIds: getManufacturerIds(names),
          isActive: true,
          isVerified: false,
        },
      },
      upsert: true,
    },
  }));

  await VaccineModel.bulkWrite(vaccineOperations);
  console.log(`Seeded ${vaccineSeeds.length} vaccines and ${manufacturerNames.length} manufacturers.`);
};
