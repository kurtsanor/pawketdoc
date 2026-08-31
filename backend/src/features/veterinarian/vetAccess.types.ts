import { Types } from "mongoose";

export type VetAccessStatus = "active" | "revoked";

export interface VetAccess {
  vetId: Types.ObjectId;
  petId: Types.ObjectId;
  grantedBy: Types.ObjectId;
  status: VetAccessStatus;
  grantedAt: Date;
  revokedAt?: Date;
}