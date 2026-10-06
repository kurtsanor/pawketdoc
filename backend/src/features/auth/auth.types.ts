import { BaseUser, LguUser, VetUser } from "../user/user.types.js";

/**
 * BaseRegisterDto represents the common structure for user registration data in the system.
 * It includes fields for email, password, first name, last name, and location.
 * This type serves as a foundation for more specific registration types based on user roles, such as OWNER, VETERINARIAN, and LGU.
 */
type BaseRegisterDto = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  location: string;
};

/**
 * RegisterDto is a discriminated union type that represents the different registration data structures for various user roles in the system.
 * It extends the BaseRegisterDto type and adds role-specific fields for each user role:
 * - For the "OWNER" role, no additional fields are required.
 */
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

/**
 * RegisterResponse is a union type that represents the possible responses returned after a successful user registration in the system.
 */
export type RegisterResponse = BaseUser | VetUser | LguUser;

/**
 * LoginDto represents the data transfer object for user login in the system.
 */
export type LoginDto = {
  email: string;
  password: string;
};

/**
 * LoginResponse represents the response returned after a successful user login in the system.
 * It includes an access token that can be used for authentication in api requests.
 */
export type LoginResponse = {
  accessToken: string;
};

export type VerifyEmailDto = {
  token: string;
};

export type ResendVerificationDto = {
  email: string;
};
