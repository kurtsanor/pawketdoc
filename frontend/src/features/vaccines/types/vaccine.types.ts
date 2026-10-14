export type VaccineOption = {
  _id: string;
  vaccineName: string;
  species: "Dog" | "Cat";
  isVerified: boolean;
  manufacturerIds: {
    _id: string;
    manufacturerName: string;
    isVerified: boolean;
  }[];
};

/**
 * ManagedVaccine type represents a vaccine in the admin vaccine catalog, including inactive vaccines.
 * The record count is the number of vaccination records that already use the vaccine.
 */
export type ManagedVaccine = {
  _id: string;
  vaccineName: string;
  species: "Dog" | "Cat";
  isActive: boolean;
  isVerified: boolean;
  manufacturerIds: {
    _id: string;
    manufacturerName: string;
    isActive: boolean;
    isVerified: boolean;
  }[];
  recordCount: number;
  createdAt: string;
  updatedAt: string;
};

export type ManufacturerOption = {
  _id: string;
  manufacturerName: string;
  isVerified: boolean;
};

export type VaccinePayload = {
  vaccineName: string;
  species: "Dog" | "Cat";
  manufacturerIds: string[];
  isActive: boolean;
  isVerified: boolean;
};

export type VaccineDraft = Pick<
  VaccinePayload,
  "vaccineName" | "species" | "manufacturerIds"
>;

export type VaccineRequestDecision = "APPROVE" | "REJECT";

export type VaccineRequest = Omit<ManagedVaccine, "recordCount"> & {
  requestedAt: string;
  requestedBy: { firstName: string; lastName: string } | null;
};

export type ProcessedVaccineRequest = Omit<
  VaccineRequest,
  "manufacturerIds" | "requestedBy"
> & {
  manufacturerIds: string[];
  requestedBy?: string;
  requestRecordId?: string;
  approvalStatus: "APPROVED";
};
