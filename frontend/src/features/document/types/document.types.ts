export type UploadDocumentRequest = {
  petId: string;
  formData: FormData;
};

export type PetDocument = {
  _id: string;
  petId: string;
  userId: string;
  publicId: string;
  fileName: string;
  mimeType: string;
  resourceType: string;
  format: string;
  createdAt: Date;
  updatedAt: Date;
};
