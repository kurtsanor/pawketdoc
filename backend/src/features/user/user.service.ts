import { inject, injectable } from "tsyringe";
import { LguModel, OwnerModel, UserModel, VetModel } from "./user.model.js";
import { CreateUserDto } from "./user.types.js";
import { RegisterResponse } from "../auth/auth.types.js";
import { PasswordService } from "../../lib/password.service.js";

@injectable() // Marks the class as a singleton to be managed by the engine
export class UserService {
  constructor(
    @inject(PasswordService) private passwordService: PasswordService,
  ) {}

  /**
   * Creates a new user based on the provided payload and role.
   * @param payload data containing user information, including the role (OWNER, VETERINARIAN, LGU)
   * @returns a promise resolving to the created user
   */
  async create(payload: CreateUserDto): Promise<RegisterResponse> {
    /**
     * Check if there is already an existing user with this email.
     * If yes, throw an error indicating the email already exist, otherwise proceed to creating the user
     */
    const isExistingEmail = await UserModel.findOne({ email: payload.email });

    if (isExistingEmail) {
      throw new Error("Email already exists");
    }

    /**
     * Retrieve the password from the payload
     * then hash it before user creation
     */
    const { password } = payload;
    const hashedPassword = await this.passwordService.hashPassword(password);

    switch (payload.role) {
      case "VETERINARIAN":
        return await VetModel.create({
          ...payload,
          password: hashedPassword,
          enabled: false,
        });

      case "LGU":
        return await LguModel.create({
          ...payload,
          password: hashedPassword,
          enabled: false,
        });

      case "OWNER":
        return await OwnerModel.create({
          enabled: true,
          ...payload,
          password: hashedPassword,
        });

      default:
        throw new Error("Invalid role");
    }
  }
}
