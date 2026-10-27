import { createHash, randomBytes } from "node:crypto";
import { inject, injectable } from "tsyringe";
import {
  AdminModel,
  LguModel,
  OwnerModel,
  RegistrationAttachmentModel,
  UserModel,
  VetModel,
} from "./user.model.js";
import {
  BaseUser,
  CreateAdminDto,
  AdminCreateUserDto,
  CreateUserDto,
  LguUser,
  RegistrationAttachment,
  VetUser,
} from "./user.types.js";
import { RegisterResponse } from "../auth/auth.types.js";
import { PasswordService } from "../../lib/password.service.js";
import { EmailService } from "../../lib/email.service.js";
import {
  CloudinaryResourceType,
  UploadService,
} from "../../lib/upload.service.js";
import { SearchVerifiedVetsDto } from "../sharing/sharing.types.js";
import { AuditLogService } from "../audit-log/audit-log.service.js";
import {
  auditAction,
  AuditActor,
  writeAuditLog,
} from "../audit-log/audit-log.helper.js";
import { AccessModel } from "../access/access.model.js";
import { ShareModel } from "../sharing/sharing.model.js";
import { PetModel } from "../pet/pet.model.js";

export const CONSENT_VERSION = "2026-10";

@injectable() // Marks the class as a singleton to be managed by the engine
export class UserService {
  constructor(
    @inject(PasswordService) private passwordService: PasswordService,
    @inject(UploadService) private uploadService: UploadService,
    @inject(AuditLogService) private auditLogService: AuditLogService,
    @inject(EmailService) private emailService: EmailService,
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

    let createdUser;

    switch (payload.role) {
      case "VETERINARIAN":
        const { files: vetFiles, ...vetData } = payload;
        createdUser = await VetModel.create({
          ...vetData,
          password: hashedPassword,
          enabled: false,
          consentAcceptedAt: new Date(),
          consentVersion: CONSENT_VERSION,
        });
        break;

      case "LGU":
        const { files: lguFiles, ...lguData } = payload;
        createdUser = await LguModel.create({
          ...lguData,
          password: hashedPassword,
          enabled: false,
          consentAcceptedAt: new Date(),
          consentVersion: CONSENT_VERSION,
        });
        break;

      case "OWNER":
        createdUser = await OwnerModel.create({
          email: payload.email,
          firstName: payload.firstName,
          lastName: payload.lastName,
          location: payload.location,
          role: payload.role,
          enabled: false,
          password: hashedPassword,
          consentAcceptedAt: new Date(),
          consentVersion: CONSENT_VERSION,
        });
        break;

      default:
        throw new Error("Invalid role");
    }

    if (payload.role !== "OWNER") {
      const absoluteBuffer = payload.files[0]!.buffer;
      const uploadResult = await this.uploadService.uploadFile(
        absoluteBuffer,
        "pawketdoc/register_attachments",
      );

      // Save the uploaded file information to the user document
      await RegistrationAttachmentModel.create({
        userId: createdUser._id,
        publicId: uploadResult.public_id,
        fileName: payload.files[0]!.originalname,
        mimeType: payload.files[0]!.mimetype,
        resourceType: uploadResult.resource_type,
        format: uploadResult.format,
      });
    }

    return createdUser;
  }

  async createByAdmin(
    payload: AdminCreateUserDto,
    actor: AuditActor,
  ): Promise<{ user: RegisterResponse; setupEmailSent: boolean }> {
    /**
     * Check if there is already an existing user with this email.
     * If yes, throw an error indicating the email already exist, otherwise proceed to creating the user
     */
    const isExistingEmail = await UserModel.findOne({ email: payload.email });

    if (isExistingEmail) {
      throw new Error("Email already exists");
    }

    const setupToken = randomBytes(32).toString("hex");
    const setupTokenHash = createHash("sha256").update(setupToken).digest("hex");
    const setupTokenExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    let createdUser;

    const accountDetails = {
      email: payload.email,
      firstName: payload.firstName,
      lastName: payload.lastName,
      location: payload.location,
    };

    switch (payload.role) {
      case "VETERINARIAN":
        createdUser = await VetModel.create({
          ...accountDetails,
          role: "VETERINARIAN",
          clinicName: payload.clinicName,
          veterinaryLicenseNumber: payload.veterinaryLicenseNumber,
          setupTokenHash,
          setupTokenExpiresAt,
          isVerified: true,
          enabled: true,
        });
        break;

      case "LGU":
        createdUser = await LguModel.create({
          ...accountDetails,
          role: "LGU",
          setupTokenHash,
          setupTokenExpiresAt,
          isVerified: true,
          enabled: true,
        });
        break;

      case "OWNER":
        createdUser = await OwnerModel.create({
          ...accountDetails,
          role: "OWNER",
          enabled: true,
          setupTokenHash,
          setupTokenExpiresAt,
        });
        break;

      case "ADMIN":
        createdUser = await AdminModel.create({
          enabled: true,
          ...payload,
          setupTokenHash,
          setupTokenExpiresAt,
        });
        break;

      default:
        throw new Error("Invalid role");
    }
    await writeAuditLog(
      this.auditLogService,
      actor,
      auditAction("CREATE"),
      "User",
      createdUser._id.toString(),
      {
        createdRole: createdUser.role,
        source: "admin",
      },
    );
    let setupEmailSent = true;
    try {
      const frontendUrl = (
        process.env.FRONTEND_URL || "https://pawketdoc.pages.dev"
      ).replace(/\/$/, "");
      const setupUrl = `${frontendUrl}/setup-account?token=${encodeURIComponent(setupToken)}`;
      const fullName = `${createdUser.firstName} ${createdUser.lastName}`.trim();
      await this.emailService.send({
        to: createdUser.email,
        subject: "Set up your PawketDoc account",
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #181818; max-width: 640px; margin: 0 auto;">
            <h2>Set up your PawketDoc account</h2>
            <p>Hello ${this.escapeHtml(fullName)},</p>
            <p>A PawketDoc account has been created for you by an administrator. Please use the link below to set your password and activate access to your account.</p>
            <p style="margin: 24px 0;">
              <a href="${this.escapeHtml(setupUrl)}" style="display: inline-block; padding: 12px 20px; background: #1870C7; color: #ffffff; text-decoration: none; border-radius: 6px;">Set up my account</a>
            </p>
            <p>This link expires in 24 hours and can only be used once.</p>
          </div>
        `,
        text: `A PawketDoc account has been created for you by an administrator. Please use the link below to set your password and activate access to your account.\n\nSet up your account: ${setupUrl}\n\nThis link expires in 24 hours and can only be used once.`,
      });
    } catch (error) {
      setupEmailSent = false;
      await UserModel.findByIdAndUpdate(createdUser._id, {
        $unset: { setupTokenHash: 1, setupTokenExpiresAt: 1 },
      });
      console.error("Failed to send account setup email:", error);
    }

    return { user: createdUser, setupEmailSent };
  }

  /**
   * Finds a user by their email address.
   * @param email the email address of the user to find
   * @returns the user document if found, otherwise null
   */
  async findByEmail(
    email: string,
  ): Promise<BaseUser | VetUser | LguUser | null> {
    return await UserModel.findOne({ email }).select(
      "+password +setupTokenHash +setupTokenExpiresAt +emailVerificationTokenHash +emailVerificationTokenExpiresAt +emailVerificationLastSentAt",
    );
  }

  /**
   * Finds a user by their ID.
   * @param userId the ID of the user to find
   * @returns the user document if found, otherwise null
   */
  async findById(userId: string): Promise<BaseUser | null> {
    return await UserModel.findById(userId).select("location role");
  }

  /**
   * Sets the verification status of a veterinarian to true
   * @param userId the id of the veterinarian
   * @returns the updated model of the vet
   */
  async verify(
    userId: string,
    actor: AuditActor,
  ): Promise<VetUser | LguUser | null> {
    const user = await UserModel.findById(userId).select("role");

    if (!user) {
      return null;
    }

    let verifiedUser: VetUser | LguUser | null = null;

    if (user.role === "LGU") {
      verifiedUser = await LguModel.findByIdAndUpdate(
        userId,
        { isVerified: true, enabled: true },
        { new: true },
      );
    } else if (user.role === "VETERINARIAN") {
      verifiedUser = await VetModel.findByIdAndUpdate(
        userId,
        { isVerified: true, enabled: true },
        { new: true },
      );
    }

    if (verifiedUser) {
      await writeAuditLog(
        this.auditLogService,
        actor,
        auditAction("VERIFY"),
        "User",
        userId,
      );

      try {
        await this.sendVerificationApprovalEmail(verifiedUser);
      } catch (error) {
        console.error("Failed to send verification approval email:", error);
      }
    }

    return verifiedUser;
  }

  private async sendVerificationApprovalEmail(
    user: VetUser | LguUser,
  ): Promise<void> {
    const fullName = `${user.firstName} ${user.lastName}`.trim();
    const roleLabel = user.role === "VETERINARIAN" ? "Veterinarian" : "LGU";
    const frontendUrl = (
      process.env.FRONTEND_URL || "http://localhost:5173"
    ).replace(/\/$/, "");
    const loginUrl = `${frontendUrl}/login`;

    const escapedName = this.escapeHtml(fullName);
    const escapedEmail = this.escapeHtml(user.email);
    const escapedRole = this.escapeHtml(roleLabel);
    const escapedLoginUrl = this.escapeHtml(loginUrl);

    await this.emailService.send({
      to: user.email,
      subject: "PawketDoc Account Approved – You Can Now Log In",
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #181818; max-width: 640px; margin: 0 auto;">
          <h2>Your PawketDoc account has been approved.</h2>
          <p>Hello ${escapedName},</p>
          <p>
            We are pleased to inform you that your <strong>${escapedRole}</strong> account
            has been successfully verified and approved by a PawketDoc administrator.
          </p>

          <h3>Account Details</h3>
          <p><strong>Name:</strong> ${escapedName}</p>
          <p><strong>Account type:</strong> ${escapedRole}</p>
          <p><strong>Email:</strong> ${escapedEmail}</p>

          <p>
            You can now access your PawketDoc account using the email address and password
            you provided during registration.
          </p>

          <p style="margin: 24px 0;">
            <a href="${escapedLoginUrl}"
               style="display: inline-block; padding: 12px 20px; background: #1870C7; color: #ffffff; text-decoration: none; border-radius: 6px;">
              Log In to PawketDoc
            </a>
          </p>

          <p>If the button above does not work, you can log in here:</p>
          <p><a href="${escapedLoginUrl}">${escapedLoginUrl}</a></p>

          <p>Thank you,<br />The PawketDoc Team</p>
        </div>
      `,
      text: `Your PawketDoc account has been approved.

Hello ${fullName},

We are pleased to inform you that your ${roleLabel} account has been successfully verified and approved by a PawketDoc administrator.

Account Details
Name: ${fullName}
Account type: ${roleLabel}
Email: ${user.email}

You can now access your PawketDoc account using the email address and password you provided during registration.

Log in to PawketDoc: ${loginUrl}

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
   * Updates the "enabled" status of the user to true
   * @param userId the id of the user
   * @returns the updated user model
   */
  async enable(userId: string, actor: AuditActor): Promise<void> {
    const targetUser = await UserModel.findById(userId).select("role");

    if (!targetUser) {
      throw new Error("User not found");
    }

    if (targetUser.role === "VETERINARIAN") {
      const vet = await VetModel.findById(userId).select("isVerified");

      if (!vet || !vet.isVerified) {
        throw new Error(
          "Cannot enable an account that has not been verified",
        );
      }
    } else if (targetUser.role === "LGU") {
      const lgu = await LguModel.findById(userId).select("isVerified");

      if (!lgu || !lgu.isVerified) {
        throw new Error(
          "Cannot enable an account that has not been verified",
        );
      }
    }

    await UserModel.updateOne(
      { _id: userId },
      { $set: { enabled: true } },
    );

    await writeAuditLog(
      this.auditLogService,
      actor,
      auditAction("ENABLE"),
      "User",
      userId,
      { enabledUserId: userId },
    );
  }

  /**
   * Disables a user by setting their "enabled" status to false.
   * @param userId the id of the user to disable
   * @param actor the actor performing the action
   * @returns the updated user model
   */
  async disable(userId: string, actor: AuditActor): Promise<void> {
    if (actor.userId === userId) {
      throw new Error("You cannot disable your own account");
    }

    const targetUser = await UserModel.findById(userId).select("role");

    if (!targetUser) {
      throw new Error("User not found");
    }

    if (targetUser.role === "ADMIN") {
      throw new Error("You cannot disable another admin account");
    }

    await UserModel.updateOne(
      { _id: userId },
      { $set: { enabled: false } },
    );

    await writeAuditLog(
      this.auditLogService,
      actor,
      auditAction("DISABLE"),
      "User",
      userId,
      { disabledUserId: userId },
    );
  }

  /**
 * Anonymizes the authenticated owner's account while preserving
 * pet profiles and associated health records.
 */
  async deleteMyAccount(userId: string, actor?: AuditActor): Promise<void> {
    const user = await UserModel.findOne({
      _id: userId,
      role: "OWNER",
    }).select("_id");

    if (!user) {
      throw new Error("User not found");
    }

    // Find the owner's pets without deleting their profiles.
    const petIds = await PetModel.distinct("_id", {
      userId: user._id,
    });

    // Revoke active access to these pets.
    await AccessModel.updateMany(
      {
        petId: { $in: petIds },
        status: "active",
      },
      {
        $set: {
          status: "revoked",
          revokedAt: new Date(),
        },
      },
    );

    // Invalidate all sharing links created by this owner.
    await ShareModel.deleteMany({
      ownerId: user._id,
    });

    // Replace identifying information and disable the account.
    const result = await UserModel.updateOne(
      {
        _id: user._id,
        role: "OWNER",
      },
      {
        $set: {
          email: `deleted-${user._id.toString()}@anonymized.invalid`,
          firstName: "Deleted",
          lastName: "Account",
          location: "Unavailable",
          enabled: false,
        },
        $unset: {
          password: 1,
          emailVerificationTokenHash: 1,
          emailVerificationTokenExpiresAt: 1,
          emailVerificationLastSentAt: 1,
          setupTokenHash: 1,
          setupTokenExpiresAt: 1,
        },
      },
    );

    if (result.matchedCount === 0) {
      throw new Error("User not found");
    }

    // Log the deletion (no personal data in metadata).
    await writeAuditLog(
      this.auditLogService,
      actor ?? { userId: user._id.toString(), role: "OWNER" },
      auditAction("DELETE"),
      "User",
      user._id.toString(),
      { type: "ACCOUNT_DELETION", petsAffected: petIds.length },
    );
  }

  /**
   * Updates the owner's own profile (name and location only).
   */
  async updateMyProfile(
    userId: string,
    data: { firstName: string; lastName: string; location: string },
    actor: AuditActor,
  ) {
    const user = await UserModel.findOneAndUpdate(
      { _id: userId, role: "OWNER" },
      {
        $set: {
          firstName: data.firstName,
          lastName: data.lastName,
          location: data.location,
        },
      },
      { new: true },
    );
    if (!user) throw new Error("User not found");

    await writeAuditLog(
      this.auditLogService,
      actor,
      auditAction("UPDATE"),
      "User",
      userId,
      { type: "PROFILE_UPDATE", fields: ["firstName", "lastName", "location"] },
    );
    return user;
  }

  /**
   * Finds all the unverified veterinarians/lgu
   * @returns a list of unverified veterinarians/lgu
   */
  async findAllUnverified(): Promise<(VetUser | LguUser)[]> {
    return await UserModel.find({ isVerified: false }).select(
      "-password -setupTokenHash -setupTokenExpiresAt -emailVerificationTokenHash -emailVerificationTokenExpiresAt -emailVerificationLastSentAt",
    );
  }

  /**
   * Finds a user by their ID and retrieves their associated registration attachments.
   * @param userId the ID of the user to find
   * @returns the user and their registration attachments
   */
  async findByIdWithAttachments(userId: string): Promise<{
    user: BaseUser | VetUser | LguUser;
    attachments: RegistrationAttachment[];
    downloadableUrl: string;
  }> {
    const user = await UserModel.findById(userId).select(
      "firstName lastName email role location isVerified enabled",
    );
    if (!user) {
      throw new Error("User not found");
    }

    const attachments = await RegistrationAttachmentModel.find({
      userId: user._id,
    });
    if (attachments.length === 0) {
      throw new Error("No registration attachments found");
    }

    const downloadableUrl = this.uploadService.createPrivateDownloadUrl(
      attachments[0]!.publicId,
      attachments[0]!.format,
      attachments[0]!.resourceType as CloudinaryResourceType,
    );

    return {
      user,
      attachments,
      downloadableUrl,
    };
  }

  /**
   * Initializes an admin account
   * @param payload data containing admin information
   * @returns the created admin model
   */
  async initAdminAccount(payload: CreateAdminDto): Promise<BaseUser> {
    /**
     * Retrieve the password from the payload
     * then hash it before user creation
     */
    const { password } = payload;
    const hashedPassword = await this.passwordService.hashPassword(password);

    return await AdminModel.create({
      email: payload.email,
      password: hashedPassword,
      firstName: payload.firstName,
      lastName: payload.lastName,
      location: payload.location,
      enabled: true,
    });
  }

  /**
   * Removes a user and their associated registration attachments from the database.
   * @param userId the ID of the user to remove
   * @returns a promise that resolves when the operation is complete
   */
  async reject(
    userId: string,
    actor: AuditActor,
    rejectionReason: string,
  ): Promise<void> {
    const reason = rejectionReason?.trim();

    if (!reason) {
      throw new Error("Rejection reason is required");
    }

    const user = await UserModel.findById(userId).select(
    "firstName lastName email role isVerified enabled",
    );

    if (!user) throw new Error("User not found");

    if (user.role !== "VETERINARIAN" && user.role !== "LGU") {
      throw new Error(
        "Only veterinarian or LGU accounts can be rejected through verification",
      );
    }

    if (user.enabled) {
      throw new Error("Only pending accounts can be rejected");
    }

    try {
      await this.sendVerificationRejectionEmail(user, reason);
    } catch (error) {
      // Rejection should still proceed if the notification email cannot be sent.
      console.error("Failed to send verification rejection email:", error);
    }

    const attachments = await RegistrationAttachmentModel.find({ userId });

    for (const attachment of attachments) {
      await this.uploadService.deleteFileByPublicId(
        attachment.publicId,
        attachment.resourceType as CloudinaryResourceType,
      );
    }

    const deletedUser = await UserModel.findByIdAndDelete(userId);

    if (!deletedUser) {
      throw new Error("User not found");
    }

    await RegistrationAttachmentModel.deleteMany({ userId });
    await writeAuditLog(
      this.auditLogService,
      actor,
      auditAction("REJECT"),
      "User",
      userId,
      { rejectionProvided: true },
    );
  }

  private async sendVerificationRejectionEmail(
    user: VetUser | LguUser | BaseUser,
    rejectionReason: string,
  ): Promise<void> {
    const fullName = `${user.firstName} ${user.lastName}`.trim();
    const roleLabel = user.role === "VETERINARIAN" ? "Veterinarian" : "LGU";
    const escapedName = this.escapeHtml(fullName);
    const escapedEmail = this.escapeHtml(user.email);
    const escapedRole = this.escapeHtml(roleLabel);
    const escapedReason = this.escapeHtml(rejectionReason);

    await this.emailService.send({
      to: user.email,
      subject: "PawketDoc Registration Update – Verification Not Approved",
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #181818; max-width: 640px; margin: 0 auto;">
          <h2>Your PawketDoc registration was not approved.</h2>
          <p>Hello ${escapedName},</p>
          <p>
            We are writing to inform you that your <strong>${escapedRole}</strong>
            account registration was not approved by a PawketDoc administrator.
          </p>

          <h3>Registration Details</h3>
          <p><strong>Name:</strong> ${escapedName}</p>
          <p><strong>Account type:</strong> ${escapedRole}</p>
          <p><strong>Email:</strong> ${escapedEmail}</p>

          <h3>Reason for Rejection</h3>
          <p style="white-space: pre-line;">${escapedReason}</p>

          <p>
            If you believe this decision was made in error or need clarification,
            please contact the PawketDoc team.
          </p>

          <p>Thank you,<br />The PawketDoc Team</p>
        </div>
      `,
      text: `Your PawketDoc registration was not approved.

Hello ${fullName},

We are writing to inform you that your ${roleLabel} account registration was not approved by a PawketDoc administrator.

Registration Details
Name: ${fullName}
Account type: ${roleLabel}
Email: ${user.email}

Reason for Rejection
${rejectionReason}

If you believe this decision was made in error or need clarification, please contact the PawketDoc team.

Thank you,
The PawketDoc Team`,
    });
  }

  /**
   * Retrieves a paginated list of users from the database.
   * @param page the page number to retrieve (default is 1)
   * @param limit the number of users to retrieve per page (default is 10)
   * @param search the search term to filter users by
   * @returns the paginated list of users along with pagination information
   */
  async findPaginatedUsers(
    page: number = 1,
    limit: number = 10,
    search: string = "",
    role: "OWNER" | "VETERINARIAN" | "LGU" | "ADMIN" | "ALL" = "ALL",
  ): Promise<{
    users: (BaseUser | VetUser | LguUser)[];
    pagination: {
      total: number;
      page: number;
      pages: number;
    };
  }> {
    const query: Record<string, any> = {};

    if (role !== "ALL") {
      query.role = role;
    }

    const escapedSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    if (escapedSearch) {
      query.$or = [
        { firstName: { $regex: escapedSearch, $options: "i" } },
        { lastName: { $regex: escapedSearch, $options: "i" } },
        { email: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    const skip = (page - 1) * limit;
    const [users, totalItems] = await Promise.all([
      UserModel.find(query)
        .skip(skip)
        .limit(limit)
        .select(
          "-password -setupTokenHash -setupTokenExpiresAt -emailVerificationTokenHash -emailVerificationTokenExpiresAt -emailVerificationLastSentAt",
        ),
      UserModel.countDocuments(query),
    ]);

    const totalPages = Math.ceil(totalItems / limit);

    return {
      users,
      pagination: {
        total: totalItems,
        page: page,
        pages: totalPages,
      },
    };
  }

  /**
   * Searches enabled, verified veterinarians by name, clinic, or location.
   * Treats search terms as literal text and returns up to 30 matching veterinarians.
   * @param query the search criteria, including the search text q
   * @returns the matching veterinarians with their public directory details
   */
  async searchVerifiedVets({ q }: SearchVerifiedVetsDto) {
    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const words = escaped.split(/\s+/).filter(Boolean);
    return VetModel.find({
      enabled: true,
      isVerified: true,
      ...(words.length
        ? {
            $and: words.map((word) => ({
              $or: ["firstName", "lastName", "clinicName", "location"].map(
                (field) => ({ [field]: { $regex: word, $options: "i" } }),
              ),
            })),
          }
        : {}),
    })
      .select("firstName lastName clinicName location isVerified")
      .sort({ lastName: 1, _id: 1 })
      .limit(30)
      .lean();
  }
}
