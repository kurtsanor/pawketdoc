export type VaccinationStatus = "up-to-date" | "due-soon" | "overdue";
export type VerificationStatus = "verified" | "unverified";

export interface Vaccination {
  id: string;
  vaccineName: string;
  dateAdministered: string;
  nextDueDate: string;
  verificationStatus: VerificationStatus;
  administeredBy: string;
}
