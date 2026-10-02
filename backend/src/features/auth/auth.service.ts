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
import { EmailService } from "../../lib/email.service.js";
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
    @inject(EmailService) private emailService: EmailService,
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

    if (payload.role === "VETERINARIAN" || payload.role === "LGU") {
      try {
        await this.sendRegistrationEmail(payload);
      } catch (error) {
        console.error("Failed to send registration email:", error);
      }
    }

    return user;
  }

  private async sendRegistrationEmail(
    payload: Extract<CreateUserDto, { role: "VETERINARIAN" | "LGU" }>,
  ): Promise<void> {
    const fullName = `${payload.firstName} ${payload.lastName}`.trim();
    const roleLabel = payload.role === "VETERINARIAN" ? "Veterinarian" : "LGU";
    const escapedName = this.escapeHtml(fullName);
    const escapedEmail = this.escapeHtml(payload.email);
    const escapedRole = this.escapeHtml(roleLabel);
    const escapedLocation = this.escapeHtml(payload.location);

    const licenseRow =
      payload.role === "VETERINARIAN"
        ? `<p><strong>License number (last 4 digits):</strong> ${this.escapeHtml(payload.veterinaryLicenseNumber.slice(-4))}</p>`
        : "";

    const licenseText =
      payload.role === "VETERINARIAN"
        ? `License number (last 4 digits): ${payload.veterinaryLicenseNumber.slice(-4)}\n`
        : "";

    await this.emailService.send({
      to: payload.email,
      subject: "PawketDoc Registration Received – Account Under Verification",
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #181818; max-width: 640px; margin: 0 auto;">
          <h2>Thank you for registering with PawketDoc.</h2>
          <p>Hello ${escapedName},</p>
          <p>
            We have successfully received your registration. Your <strong>${escapedRole}</strong>
            account is currently under verification by a PawketDoc administrator.
          </p>

          <h3>Registration Details</h3>
          <p><strong>Name:</strong> ${escapedName}</p>
          <p><strong>Account type:</strong> ${escapedRole}</p>
          <p><strong>Email:</strong> ${escapedEmail}</p>
          <p><strong>Location:</strong> ${escapedLocation}</p>
          ${licenseRow}

          <p>
            Please wait for another email confirming that your account has been approved.
            You will be able to access your PawketDoc account once verification is complete.
          </p>

          <p>
            <strong>Security notice:</strong> If you did not register for a PawketDoc account
            using this email address, please contact us immediately.
          </p>

          <p>Thank you,<br />The PawketDoc Team</p>
        </div>
      `,
      text: `Thank you for registering with PawketDoc.

Hello ${fullName},

We have successfully received your registration. Your ${roleLabel} account is currently under verification by a PawketDoc administrator.

Registration Details
Name: ${fullName}
Account type: ${roleLabel}
Email: ${payload.email}
Location: ${payload.location}
${licenseText}
Please wait for another email confirming that your account has been approved. You will be able to access your PawketDoc account once verification is complete.

Security notice: If you did not register for a PawketDoc account using this email address, please contact us immediately.

Thank you,
The PawketDoc Team`,
    });
  }

  private escapeHtml(value: string): string {
    return value
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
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

    const isVerified = "isVerified" in user ? user.isVerified : true;

    if (
      (user.role === "VETERINARIAN" || user.role === "LGU") &&
      !isVerified
    ) {
      throw new Error(
        "Your account is currently under verification. You will receive an email once your account has been approved.",
      );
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
