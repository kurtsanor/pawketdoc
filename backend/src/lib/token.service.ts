import { injectable } from "tsyringe";
import jwt from "jsonwebtoken";
import { requireEnv } from "../config/env.js";

@injectable()
export class TokenService {
  constructor() {}

  /**
   * Generates a JWT token for the given payload.
   * @param payload The payload to include in the token.
   * @returns The generated JWT token.
   */
  generateToken(payload: { _id: string; role: string }): string {
    return jwt.sign(
      {
        userId: payload._id,
        role: payload.role,
      },
      requireEnv("JWT_SECRET"),
      {
        expiresIn: "1h",
      },
    );
  }

  /**
   * Verifies the given JWT token and returns the decoded payload.
   * @param token The JWT token to verify.
   * @returns The decoded payload.
   */
  verifyToken(token: string) {
    return jwt.verify(
      token,
      requireEnv("JWT_SECRET"),
    ) as {
      userId: string;
      role: string;
      iat: number;
      exp: number;
    };
  }
}
