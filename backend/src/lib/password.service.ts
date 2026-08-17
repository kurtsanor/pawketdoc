import { injectable } from "tsyringe";
import bcrypt from "bcrypt";

@injectable() // Marks the class as a singleton to be managed by the engine
export class PasswordService {
  private readonly SALT_ROUNDS = 10;

  /**
   * Hashes the provided password using bcrypt with a specified number of salt rounds.
   * @param password the plain text password to be hashed
   * @returns the hashed password
   */
  async hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, this.SALT_ROUNDS);
  }

  /**
   * Compares a plain text password with a hashed password to check if they match.
   * @param password the plain text password to be compared
   * @param hashedPassword the hashed password to compare against
   * @returns true if the passwords match, false otherwise
   */
  async comparePassword(
    password: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return await bcrypt.compare(password, hashedPassword);
  }
}
