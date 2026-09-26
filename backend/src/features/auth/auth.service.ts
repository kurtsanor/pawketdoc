import { inject, injectable } from "tsyringe";
import { UserService } from "../user/user.service.js";
import {
  LoginDto,
  LoginResponse,
  RegisterDto,
  RegisterResponse,
} from "./auth.types.js";
import { TokenService } from "../../lib/token.service.js";
import { PasswordService } from "../../lib/password.service.js";
import { CreateUserDto } from "../user/user.types.js";
import { AuditLogService } from "../audit-log/audit-log.service.js";
import {
  auditAction,
  AuditActor,
  writeAuditLog,
} from "../audit-log/audit-log.helper.js";

@injectable() // Marks the class as a singleton to be managed by the engine
export class AuthService {
  constructor(
    @inject(UserService) private userService: UserService,
    @inject(TokenService) private tokenService: TokenService,
    @inject(PasswordService) private passwordService: PasswordService,
    @inject(AuditLogService) private auditLogService: AuditLogService,
  ) {}

  /**
   * Registers a new user
   * @param payload the data containing user information, including the role (OWNER, VETERINARIAN, LGU)
   * @returns a promise resolving to the created user
   */
  async register(payload: CreateUserDto): Promise<RegisterResponse> {
    const user = await this.userService.create(payload);
    await writeAuditLog(
      this.auditLogService,
      { userId: user._id.toString(), role: user.role },
      auditAction("CREATE"),
      "User",
      user._id.toString(),
      { source: "registration" },
    );
    return user;
  }

  /**
   * Logs in a user
   * @param payload the data containing the user's email and password
   * @returns a promise resolving to the login response
   */
  async login(payload: LoginDto): Promise<LoginResponse> {
    const user = await this.userService.findByEmail(payload.email);
    if (!user) {
      throw new Error("Invalid email or password");
    }

    const isPasswordValid = await this.passwordService.comparePassword(
      payload.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new Error("Invalid email or password");
    }

    if (!user.enabled) {
      throw new Error("User account is disabled.");
    }

    const token = this.tokenService.generateToken({
      _id: user._id.toString(),
      role: user.role,
    });

    await writeAuditLog(
      this.auditLogService,
      { userId: user._id.toString(), role: user.role },
      auditAction("LOGIN"),
      "User",
      user._id.toString(),
    );

    return { accessToken: token };
  }

  async logout(actor: AuditActor): Promise<void> {
    await writeAuditLog(
      this.auditLogService,
      actor,
      auditAction("LOGOUT"),
      "User",
      actor.userId,
    );
  }
}
