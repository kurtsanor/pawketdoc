import { BaseUser, LguUser, VetUser } from "../user/user.types.js";

type BaseRegisterDto = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  location: string;
};

export type RegisterDto =
  | (BaseRegisterDto & {
      role: "OWNER";
    })
  | (BaseRegisterDto & {
      role: "VETERINARIAN";
      clinicName: string;
      veterinaryLicenseNumber: string;
      files: Buffer[];
    })
  | (BaseRegisterDto & {
      role: "LGU";
      files: Buffer[];
    });

export type RegisterResponse = BaseUser | VetUser | LguUser;

export type LoginDto = {
  email: string;
  password: string;
};

export type LoginResponse = {
  accessToken: string;
};
