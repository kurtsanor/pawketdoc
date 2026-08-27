/**
 * UnverifiedUser type represents the structure of an unverified user object in the application.
 * It includes the user's ID, name, email, role, and optional fields for veterinarians.
 * This type is used for type-checking and ensuring consistency when working with unverified users.
 */
export type UnverifiedUser = {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: "VETERINARIAN" | "LGU" | "OWNER";
  clinicName?: string; // Optional, only for VETERINARIAN
  veterinaryLicenseNumber?: string; // Optional, only for VETERINARIAN
  createdAt: string;
};
