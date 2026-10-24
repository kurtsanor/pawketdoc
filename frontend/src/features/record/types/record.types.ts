export type RecordType =
  | "Vaccination"
  | "Medical Examination"
  | "Treatment"
  | "Medication"
  | "Laboratory Test"
  | "Procedure"
  | "Observation";

export type Record = {
  _id: string;
  permissions?: {
    canEdit: boolean;
    canDelete: boolean;
  };
  petId:
    | string
    | {
        _id: string;
        name: string;
        photoUrl?: string;
      };
  userId: {
    _id: string;
    firstName: string;
    lastName: string;
    role: string;
    isVerified: boolean;
  };
  type: RecordType;
  title: string;
  notes: string;
  recordDate: Date;
  weight: number;
  vaccineName?: string;
  manufacturer?: string;
  batchNumber?: string;
  nextDueDate?: Date;
  findings?: string;
  diagnosis?: string;
  treatmentName?: string;
  description?: string;
  medicationName?: string;
  dosage?: string;
  frequency?: string;
  duration?: string;
  testName?: string;
  results?: string;
  procedureName?: string;
  procedureType?:
    | "Surgical"
    | "Dental"
    | "Diagnostic"
    | "Therapeutic"
    | "Other";
  symptoms?: string;
  category?:
    | "Behavior"
    | "Appetite"
    | "Activity"
    | "Appearance"
    | "Symptom"
    | "Other";
  attachments?: {
    _id: string;
    fileName: string;
    mimeType: string;
    resourceType: "image" | "video" | "document";
    format: string;
  }[];
};

export type PaginatedRecords = {
  records: Record[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
};

export type AddAttachmentPayload = {
  recordId: string;
  files: FormData;
};

export type AttachmentPayload = {
  recordId: string;
  attachmentId: string;
};

export type AttachmentResponse = {
  expiresIn: number;
  fileName: string;
  mimeType: string;
  url: string;
};

export type GetRecordsParams = {
  petId: string;
  page?: number;
  limit?: number;
  type?: RecordType;
  search?: string;
};

export type GetAllRecordsParams = Omit<GetRecordsParams, "petId"> & {
  search?: string;
};
