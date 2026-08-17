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
    })
  | (BaseRegisterDto & {
      role: "LGU";
    });

export type RegisterResponse = {
  user: BaseUser | VetUser | LguUser;
};
