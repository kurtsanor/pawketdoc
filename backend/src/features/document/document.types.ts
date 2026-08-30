import type { Document, Types } from "mongoose";
import type { CloudinaryResourceType } from "../../lib/upload.service.js";

export type PetDocument = Document & {
  petId: Types.ObjectId;
  userId: Types.ObjectId;
  publicId: string;
  fileName: string;
  mimeType: string;
  resourceType: CloudinaryResourceType;
  format: string;
  createdAt: Date;
  updatedAt: Date;
};
