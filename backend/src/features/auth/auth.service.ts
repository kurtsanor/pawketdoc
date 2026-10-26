import { createHash, randomBytes } from "node:crypto";
import { inject, injectable } from "tsyringe";
import { UserService } from "../user/user.service.js";
import {
  LoginDto,
  LoginResponse,
  RegisterDto,
  RegisterResponse,
  ResendVerificationDto,
  VerifyEmailDto,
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
import { OwnerModel, UserModel } from "../user/user.model.js";

const EMAIL_VERIFICATION_TTL_MS = 30 * 60 * 1000;
const EMAIL_VERIFICATION_RESEND_COOLDOWN_MS = 60 * 1000;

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

    if (payload.role === "OWNER") {
      await this.sendOwnerVerificationEmail(user._id.toString(), payload.email);
    } else if (payload.role === "VETERINARIAN" || payload.role === "LGU") {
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
      subject: "PawketDoc Registration Received - Account Under Verification",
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

    if (!user.password || user.setupTokenHash) {
      throw new Error("Please complete your account setup before logging in.");
    }

    const isPasswordValid = await this.passwordService.comparePassword(
      payload.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new Error("Invalid email or password");
    }

    const isVerified = "isVerified" in user ? user.isVerified : true;

    if ((user.role === "VETERINARIAN" || user.role === "LGU") && !isVerified) {
      throw new Error(
        "Your account is currently under verification. You will receive an email once your account has been approved.",
      );
    }

    if (!user.enabled) {
      const isEmailUnverified =
        user.role === "OWNER" &&
        !!user.emailVerificationTokenHash;

      if (isEmailUnverified) {
        throw new Error(
          "Please verify your email address before logging in.",
        );
      }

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

  async setupAccount(
    token: string,
    password: string,
    consent = false,
  ): Promise<void> {
    if (!consent) {
      throw Object.assign(
        new Error("You must accept the Privacy Policy and Terms to continue."),
        { status: 400 },
      );
    }
    const tokenHash = this.hashVerificationToken(token);
    const user = await UserModel.findOne({
      setupTokenHash: tokenHash,
      setupTokenExpiresAt: { $gt: new Date() },
    }).select("+setupTokenHash +setupTokenExpiresAt");

    if (!user) {
      throw new Error("This account setup link is invalid or has expired.");
    }

    const passwordHash = await this.passwordService.hashPassword(password);
    const result = await UserModel.updateOne(
      {
        _id: user._id,
        setupTokenHash: tokenHash,
        setupTokenExpiresAt: { $gt: new Date() },
      },
      {
        $set: {
          password: passwordHash,
          consentAcceptedAt: new Date(),
          consentVersion: "2026-10",
        },
        $unset: { setupTokenHash: 1, setupTokenExpiresAt: 1 },
      },
    );
    if (result.modifiedCount !== 1) {
      throw new Error("This account setup link is invalid or has expired.");
    }
  }

  async verifyEmail({ token }: VerifyEmailDto): Promise<void> {
    const tokenHash = this.hashVerificationToken(token);
    const user = await OwnerModel.findOne({
      emailVerificationTokenHash: tokenHash,
    }).select("+emailVerificationTokenHash +emailVerificationTokenExpiresAt");

    if (
      !user ||
      !user.emailVerificationTokenExpiresAt ||
      user.emailVerificationTokenExpiresAt.getTime() <= Date.now()
    ) {
      throw new Error("This verification link is invalid or has expired.");
    }

    await user.updateOne({
      $set: { enabled: true },
      $unset: {
        emailVerificationTokenHash: 1,
        emailVerificationTokenExpiresAt: 1,
        emailVerificationLastSentAt: 1,
      },
    });
  }

  async resendVerification({ email }: ResendVerificationDto): Promise<void> {
    const user = await OwnerModel.findOne({ email }).select(
      "+emailVerificationLastSentAt",
    );

    if (!user || user.enabled) {
      return;
    }

    if (
      user.emailVerificationLastSentAt &&
      user.emailVerificationLastSentAt.getTime() +
        EMAIL_VERIFICATION_RESEND_COOLDOWN_MS >
        Date.now()
    ) {
      throw new Error(
        "Please wait before requesting another verification email.",
      );
    }

    await this.sendOwnerVerificationEmail(user._id.toString(), user.email);
  }

  private async sendOwnerVerificationEmail(
    userId: string,
    email: string,
  ): Promise<void> {
    const token = randomBytes(32).toString("hex");
    const now = new Date();
    const expiresAt = new Date(now.getTime() + EMAIL_VERIFICATION_TTL_MS);

    await OwnerModel.findByIdAndUpdate(userId, {
      emailVerificationTokenHash: this.hashVerificationToken(token),
      emailVerificationTokenExpiresAt: expiresAt,
      emailVerificationLastSentAt: now,
    });

    const frontendUrl = (
      process.env.FRONTEND_URL || "https://pawketdoc.pages.dev"
    ).replace(/\/$/, "");
    const verificationUrl = `${frontendUrl}/verify-email?token=${encodeURIComponent(token)}`;

    try {
      await this.emailService.send({
        to: email,
        subject: "Verify your PawketDoc email address",
        html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #181818; max-width: 640px; margin: 0 auto;">
              <h2>Verify your PawketDoc email address</h2>
              <p>Please verify your email address to activate your PawketDoc Pet Owner account.</p>
              <p style="margin: 24px 0;">
                <a href="${this.escapeHtml(verificationUrl)}"
                   style="display: inline-block; padding: 12px 20px; background: #1870C7; color: #ffffff; text-decoration: none; border-radius: 6px;">
                  Verify My Email
                </a>
              </p>
              <p>This link expires in 30 minutes and can only be used once.</p>
              <p>If you did not register for PawketDoc, you can safely ignore this email.</p>
              <p>Thank you,<br />The PawketDoc Team</p>
            </div>
          `,
        text: `Verify your PawketDoc email address

Please verify your email address to activate your PawketDoc Pet Owner account.

Verify My Email: ${verificationUrl}

This link expires in 30 minutes and can only be used once.
If you did not register for PawketDoc, you can safely ignore this email.

Thank you,
The PawketDoc Team`,
      });
    } catch (error) {
      await OwnerModel.findByIdAndUpdate(userId, {
        $unset: {
          emailVerificationTokenHash: 1,
          emailVerificationTokenExpiresAt: 1,
          emailVerificationLastSentAt: 1,
        },
      });
      throw error;
    }
  }

  private hashVerificationToken(token: string): string {
    return createHash("sha256").update(token).digest("hex");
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
