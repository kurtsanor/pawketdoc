import { inject, injectable } from "tsyringe";
import { UserService } from "../user/user.service.js";
import { RegisterDto, RegisterResponse } from "./auth.types.js";
import { PasswordService } from "../../lib/password.service.js";

@injectable() // Marks the class as a singleton to be managed by the engine
export class AuthService {
  constructor(
    @inject(UserService) private userService: UserService,
    @inject(PasswordService) private passwordService: PasswordService,
  ) {}

  /**
   * Registers a new user
   * @param payload the data containing user information, including the role (OWNER, VETERINARIAN, LGU)
   * @returns a promise resolving to the created user
   */
  async register(payload: RegisterDto): Promise<RegisterResponse> {
    const { password } = payload;
    const hashedPassword = await this.passwordService.hashPassword(password);

    return await this.userService.create({
      ...payload,
      password: hashedPassword,
    });
  }
}
