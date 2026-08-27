/**
 * Represents the request payload for user login.
 */
export type LoginRequest = {
  email: string;
  password: string;
};

/**
 * Represents the response received after a successful login operation.
 */
export type LoginResponse = {
  message: string;
};

/**
 * Represents the request payload for user registration.
 */
export type RegisterResponse = {
  message: string;
};

export type MeResponse = {
  message: string;
  data: {
    _id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
    location: string;
  };
};
