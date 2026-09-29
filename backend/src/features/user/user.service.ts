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
  CreateUserDto,
  LguUser,
  RegistrationAttachment,
  VetUser,
} from "./user.types.js";
import { RegisterResponse } from "../auth/auth.types.js";
import { PasswordService } from "../../lib/password.service.js";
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

@injectable() // Marks the class as a singleton to be managed by the engine
export class UserService {
  constructor(
    @inject(PasswordService) private passwordService: PasswordService,
    @inject(UploadService) private uploadService: UploadService,
    @inject(AuditLogService) private auditLogService: AuditLogService,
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
        });
        break;

      case "LGU":
        const { files: lguFiles, ...lguData } = payload;
        createdUser = await LguModel.create({
          ...lguData,
          password: hashedPassword,
          enabled: false,
        });
        break;

      case "OWNER":
        createdUser = await OwnerModel.create({
          enabled: true,
          ...payload,
          password: hashedPassword,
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
    payload: CreateUserDto,
    actor: AuditActor,
  ): Promise<RegisterResponse> {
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
          isVerified: true,
          enabled: true,
        });
        break;

      case "LGU":
        const { files: lguFiles, ...lguData } = payload;
        createdUser = await LguModel.create({
          ...lguData,
          password: hashedPassword,
          isVerified: true,
          enabled: true,
        });
        break;

      case "OWNER":
        createdUser = await OwnerModel.create({
          enabled: true,
          ...payload,
          password: hashedPassword,
        });
        break;

      case "ADMIN":
        createdUser = await AdminModel.create({
          enabled: true,
          ...payload,
          password: hashedPassword,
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
    return createdUser;
  }

  /**
   * Finds a user by their email address.
   * @param email the email address of the user to find
   * @returns the user document if found, otherwise null
   */
  async findByEmail(
    email: string,
  ): Promise<BaseUser | VetUser | LguUser | null> {
    return await UserModel.findOne({ email });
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

    if (user.role === "LGU") {
      const verifiedUser = await LguModel.findByIdAndUpdate(
        userId,
        { isVerified: true, enabled: true },
        { new: true },
      );
      if (verifiedUser)
        await writeAuditLog(
          this.auditLogService,
          actor,
          auditAction("VERIFY"),
          "User",
          userId,
        );
      return verifiedUser;
    }

    const verifiedUser = await VetModel.findByIdAndUpdate(
      userId,
      { isVerified: true, enabled: true },
      { new: true },
    );
    if (verifiedUser)
      await writeAuditLog(
        this.auditLogService,
        actor,
        auditAction("VERIFY"),
        "User",
        userId,
      );
    return verifiedUser;
  }

  /**
   * Updates the "enabled" status of the user to true
   * @param userId the id of the user
   * @returns the updated user model
   */
  async enable(userId: string, actor: AuditActor): Promise<BaseUser | null> {
    const enabledUser = await UserModel.findByIdAndUpdate(
      { _id: userId },
      { enabled: true },
    );
    if (enabledUser)
      await writeAuditLog(
        this.auditLogService,
        actor,
        auditAction("ENABLE"),
        "User",
        userId,
      );
    return enabledUser;
  }

  /**
   * Disables a user by setting their "enabled" status to false.
   * @param userId the id of the user to disable
   * @param actor the actor performing the action
   * @returns the updated user model
   */
  async disable(userId: string, actor: AuditActor): Promise<BaseUser | null> {
    if (actor.userId === userId) {
      throw new Error("You cannot disable your own account");
    }

    const targetUser = await UserModel.findById(userId).select("role");
    if (targetUser?.role === "ADMIN") {
      throw new Error("You cannot disable another admin account");
    }

    const disabledUser = await UserModel.findByIdAndUpdate(
      { _id: userId },
      { enabled: false },
    );
    if (disabledUser)
      await writeAuditLog(
        this.auditLogService,
        actor,
        auditAction("DISABLE"),
        "User",
        userId,
      );
    return disabledUser;
  }

  /**
   * Deletes only the authenticated user's account. Related pets, records,
   * documents, and access entries are intentionally left untouched.
   */
  async deleteMyAccount(userId: string): Promise<void> {
    const result = await UserModel.deleteOne({ _id: userId });

    if (result.deletedCount === 0) {
      throw new Error("User not found");
    }
  }

  /**
   * Finds all the unverified veterinarians/lgu
   * @returns a list of unverified veterinarians/lgu
   */
  async findAllUnverified(): Promise<(VetUser | LguUser)[]> {
    return await UserModel.find({ isVerified: false }).select("-password");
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
    const user = await UserModel.findById(userId).select("-password");
    if (!user) {
      throw new Error("User not found");
    }

    const attachments = await RegistrationAttachmentModel.find({
      userId: user._id,
    });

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
  async reject(userId: string, actor: AuditActor): Promise<void> {
    await UserModel.findByIdAndDelete(userId);
    await RegistrationAttachmentModel.deleteMany({ userId });
    await writeAuditLog(
      this.auditLogService,
      actor,
      auditAction("REJECT"),
      "User",
      userId,
    );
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

    if (search.trim()) {
      query.$or = [
        { firstName: { $regex: search, $options: "i" } },
        { lastName: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    const skip = (page - 1) * limit;
    const [users, totalItems] = await Promise.all([
      UserModel.find(query).skip(skip).limit(limit).select("-password"),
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
