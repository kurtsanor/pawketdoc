import mongoose, { Schema } from "mongoose";
import {
  AdminUser,
  BaseUser,
  LguUser,
  RegistrationAttachment,
  VetUser,
} from "./user.types.js";

/**
 * BaseUserSchema defines the structure of the base user document in MongoDB.
 * It includes common fields like email, password, firstName, lastName, and role.
 * The discriminatorKey is set to "role" to allow for different user types (OWNER, VET, ADMIN, LGU) to be stored in the same collection.
 */
const BaseUserSchema = new Schema<BaseUser>(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, select: false },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    location: { type: String, required: true },
    enabled: { type: Boolean, default: false },
    emailVerificationTokenHash: { type: String, select: false },
    emailVerificationTokenExpiresAt: { type: Date, select: false },
    emailVerificationLastSentAt: { type: Date, select: false },
    setupTokenHash: { type: String, select: false },
    setupTokenExpiresAt: { type: Date, select: false },
    // RA 10173: proof the user accepted the Privacy Policy / Terms
    consentAcceptedAt: { type: Date },
    consentVersion: { type: String },
  },
  {
    timestamps: true,
    discriminatorKey: "role", // Automatically adds a "role" field to the schema to differentiate between user types
  },
);

export const UserModel = mongoose.model<BaseUser>("User", BaseUserSchema);

/**
 * A subclass of the BaseUser model for the "OWNER" role. It doesn't add any additional fields, but it allows for type safety and role differentiation in the database.
 */
export const OwnerModel = UserModel.discriminator<BaseUser>(
  "OWNER",
  new Schema({}),
);

/**
 * A subclass of the BaseUser model for the "VETERINARIAN" role. It adds fields specific to veterinarians, such as clinicName, veterinaryLicenseNumber, and isVerified.
 */
export const VetModel = UserModel.discriminator<VetUser>(
  "VETERINARIAN",
  new Schema({
    clinicName: { type: String, required: true },
    veterinaryLicenseNumber: { type: String, required: true, unique: true },
    isVerified: { type: Boolean, default: false }, // Field to track if the veterinarian is verified
  }),
);

/**
 * A subclass of the BaseUser model for the "LGU" role. It adds a field to track whether the LGU is verified.
 */
export const LguModel = UserModel.discriminator<LguUser>(
  "LGU",
  new Schema({
    isVerified: { type: Boolean, default: false }, // Field to track if the LGU is verified
  }),
);

/**
 * A subclass of the BaseUser model for the "Admin" role
 */
export const AdminModel = UserModel.discriminator<AdminUser>(
  "ADMIN",
  new Schema(),
);

/**
 * A schema for the RegistrationAttachment model.
 */
const registrationAttachmentSchema = new Schema<RegistrationAttachment>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true,
  },
  publicId: { type: String, required: true, unique: true },
  fileName: { type: String, required: true, trim: true },
  mimeType: { type: String, required: true },
  resourceType: { type: String, required: true },
  format: { type: String, required: true },
});

export const RegistrationAttachmentModel =
  mongoose.model<RegistrationAttachment>(
    "RegistrationAttachment",
    registrationAttachmentSchema,
  );
