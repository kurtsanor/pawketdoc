import { Document, Schema, Types } from "mongoose";

/**
 * BaseUser represents the common structure for all types of users in the system.
 * It includes fields for email, password, first name, last name, location, role, and enabled status.
 * This type serves as a foundation for more specific user types, such as VetUser, LguUser, and AdminUser.
 */
export type BaseUser = Document & {
  email: string;
  password?: string;
  firstName: string;
  lastName: string;
  location: string;
  role: "OWNER" | "VETERINARIAN" | "ADMIN" | "LGU";
  enabled: boolean;
  emailVerificationTokenHash?: string;
  emailVerificationTokenExpiresAt?: Date;
  emailVerificationLastSentAt?: Date;
  setupTokenHash?: string;
  setupTokenExpiresAt?: Date;
  consentAcceptedAt?: Date;
  consentVersion?: string;
  createdAt?: Date; // added by mongoose timestamps
  updatedAt?: Date;
};

/**
 * VetUser extends the BaseUser type to include additional fields specific to veterinarians.
 * It includes the clinic name, veterinary license number, and a boolean field to track if the veterinarian is verified.
 */
export type VetUser = Document &
  BaseUser & {
    clinicName: string;
    veterinaryLicenseNumber: string;
    isVerified: boolean;
  };

/**
 * LguUser extends the BaseUser type to include a boolean field to track if the LGU is verified.
 */
export type LguUser = Document &
  BaseUser & {
    isVerified: boolean;
  };

/**
 * AdminUser extends the BaseUser type without adding any additional fields.
 */
export type AdminUser = Document & BaseUser;

/**
 * CreateUserDto represents the data transfer object for creating a new user in the system.
 * It includes fields for email, password, first name, last name, location, and role.
 * Depending on the role, additional fields may be required, such as clinicName and veterinaryLicenseNumber for veterinarians, or files for LGUs.
 */
type BaseCreateUserDto = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  location: string;
};

type BaseAdminCreateUserDto = Omit<BaseCreateUserDto, "password">;

export type AdminCreateUserDto =
  | (BaseAdminCreateUserDto & { role: "OWNER" | "ADMIN" })
  | (BaseAdminCreateUserDto & {
      role: "VETERINARIAN";
      clinicName: string;
      veterinaryLicenseNumber: string;
    })
  | (BaseAdminCreateUserDto & { role: "LGU" });

/**
 * CreateUserDto is a union type that represents the data transfer object for creating a new user in the system.
 * It includes different structures based on the user's role, allowing for role-specific fields to be included in the creation process.
 */
export type CreateUserDto =
  | (BaseCreateUserDto & {
      role: "OWNER";
    })
  | (BaseCreateUserDto & {
      role: "VETERINARIAN";
      clinicName: string;
      veterinaryLicenseNumber: string;
      files: Express.Multer.File[];
    })
  | (BaseCreateUserDto & {
      role: "ADMIN";
    })
  | (BaseCreateUserDto & {
      role: "LGU";
      files: Express.Multer.File[];
    });

export type CreateCustomUserDto =
  | (BaseCreateUserDto & {
      role: "OWNER";
    })
  | (BaseCreateUserDto & {
      role: "VETERINARIAN";
      clinicName: string;
      veterinaryLicenseNumber: string;
    })
  | (BaseCreateUserDto & {
      role: "ADMIN";
    })
  | (BaseCreateUserDto & {
      role: "LGU";
    });

/**
 * RegistrationAttachment represents the structure for registration attachments in the system.
 * It includes fields for the user ID, file name, file URL, and file type.
 * This type is used to store information about files uploaded during the registration process for users.
 */
export interface RegistrationAttachment extends Document {
  userId: Types.ObjectId;
  publicId: string;
  fileName: string;
  mimeType: string;
  resourceType: string;
  format: string;
}

/**
 * Roles is a union type that represents the different roles available in the system.
 */
export type Roles = "VETERINARIAN" | "LGU" | "ADMIN" | "OWNER";

/**
 * CreateAdminDto represents the data transfer object for creating a new admin user in the system.
 */
export type CreateAdminDto = BaseCreateUserDto;
