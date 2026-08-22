import { injectable } from "tsyringe";
import cloudinary from "../config/cloudinary.js";
import { buffer } from "stream/consumers";
import { UploadApiErrorResponse, UploadApiResponse } from "cloudinary";

@injectable()
export class UploadService {
  constructor() {}

  /**
   * Uploads a file to Cloudinary.
   * If an old public ID is provided, it deletes the old image first.
   * @param buffer the file buffer to upload
   * @param oldPublicId the public ID of the old image to delete (optional)
   * @returns the Cloudinary upload response
   */
  async uploadFile(
    buffer: Buffer,
    oldPublicId?: string,
  ): Promise<UploadApiResponse> {
    if (oldPublicId) {
      await this.deleteImageByPublicId(oldPublicId);
    }

    return new Promise<UploadApiResponse>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "pawketdoc/register_attachments", type: "authenticated" },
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
   * Deletes the image/file from cloudinary by its public ID.
   * @param publicId the public ID of the file/image
   * @returns void
   */
  async deleteImageByPublicId(publicId: string): Promise<void> {
    return await cloudinary.uploader.destroy(publicId);
  }
}
