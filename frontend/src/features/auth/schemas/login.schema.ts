import { z } from "zod";

/**
 * The login schema that defines the structure and validation rules for the login request.
 */
export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8, "Password must be at least 8 characters long"),
});
