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
  location: string;
  enabled: boolean;
};

export type User = UnverifiedUser;

export type AccessList = {
  _id: string;
  petId: string;
  createdAt: Date;
  status: string;
  userId: User;
};

/**
 * RegistrationDetails type represents the structure of registration details for a specific user.
 * It includes the user's information and an array of their registration attachments.
 * This type is used for type-checking and ensuring consistency when working with registration details.
 */
export type RegistrationDetails = {
  user: {
    _id: string;
    firstName: string;
    lastName: string;
    location: string;
    role: "VETERINARIAN" | "LGU" | "OWNER";
    clinicName?: string;
    veterinaryLicenseNumber?: string;
    email: string;
    createdAt: string;
    enabled: boolean;
  };
  attachments: {
    publicId: string;
    fileName: string;
    mimeType: string;
    resourceType: string;
    format: string;
  }[];
  downloadableUrl: string; // URL to download the attachments
};

export type PaginatedUsersResponse = {
  users: UnverifiedUser[];
  pagination: {
    total: number;
    page: number;
    pages: number;
  };
};
