import { Document, Schema, Types } from "mongoose";

export type BaseUser = Document & {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  location: string;
  role: "OWNER" | "VETERINARIAN" | "ADMIN" | "LGU";
  enabled: boolean;
};

export type VetUser = Document &
  BaseUser & {
    clinicName: string;
    veterinaryLicenseNumber: string;
    isVerified: boolean;
  };

export type LguUser = Document &
  BaseUser & {
    isVerified: boolean;
  };

export type AdminUser = Document & BaseUser;

type BaseCreateUserDto = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  location: string;
};

export type CreateUserDto =
  | (BaseCreateUserDto & {
      role: "OWNER";
    })
  | (BaseCreateUserDto & {
      role: "VETERINARIAN";
      clinicName: string;
      veterinaryLicenseNumber: string;
      files: Buffer[];
    })
  | (BaseCreateUserDto & {
      role: "ADMIN";
    })
  | (BaseCreateUserDto & {
      role: "LGU";
      files: Buffer[];
    });

export interface RegistrationAttachment extends Document {
  userId: Types.ObjectId;
  fileName: string;
  fileUrl: string;
  fileType: string;
}

export type Roles = "VETERINARIAN" | "LGU" | "ADMIN" | "OWNER";

export type CreateAdminDto = BaseCreateUserDto;
