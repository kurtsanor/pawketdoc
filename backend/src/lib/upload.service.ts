import { injectable } from "tsyringe";
import cloudinary from "../config/cloudinary.js";
import { UploadApiErrorResponse, UploadApiResponse } from "cloudinary";

export type CloudinaryResourceType = "image" | "video" | "raw";

type ExistingCloudinaryFile = {
  publicId: string;
  resourceType: CloudinaryResourceType;
};

@injectable()
export class UploadService {
  constructor() {}

  /**
   * Uploads a file to Cloudinary.
   * If an old file is provided, it deletes the old authenticated asset first.
   * @param buffer the file buffer to upload
   * @param folder the backend-controlled Cloudinary destination folder
   * @param oldFile the public ID and resource type of the old file (optional)
   * @returns the Cloudinary upload response
   */
  async uploadFile(
    buffer: Buffer,
    folder: string,
    oldFile?: ExistingCloudinaryFile,
  ): Promise<UploadApiResponse> {
    if (oldFile) {
      await this.deleteFileByPublicId(
        oldFile.publicId,
        oldFile.resourceType,
      );
    }

    return new Promise<UploadApiResponse>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          type: "authenticated",
          resource_type: "auto",
        },
        (
          error: UploadApiErrorResponse | undefined,
          result: UploadApiResponse | undefined,
        ) => {
          if (error) reject(error);
          if (!result) return reject(new Error("Upload failed"));
          else resolve(result);
        },
      );
      stream.end(buffer);
    });
  }

  /**
   * Deletes an authenticated Cloudinary asset by public ID and resource type.
   * @param publicId the public ID of the file/image
   * @param resourceType the Cloudinary resource type returned during upload
   * @returns void
   */
  async deleteFileByPublicId(
    publicId: string,
    resourceType: CloudinaryResourceType,
  ): Promise<void> {
    await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType,
      type: "authenticated",
      invalidate: true,
    });
  }

  createPrivateDownloadUrl(
    publicId: string,
    format: string,
    resourceType: CloudinaryResourceType,
    expiresInSeconds = 300,
  ): string {
    return cloudinary.utils.private_download_url(publicId, format, {
      resource_type: resourceType,
      type: "authenticated",
      expires_at: Math.floor(Date.now() / 1000) + expiresInSeconds,
    });
  }
}
