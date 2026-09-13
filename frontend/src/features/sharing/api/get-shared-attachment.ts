import axiosInstance from "@/lib/axios";

/**
 * Generates a download URL for a shared attachment.
 * @param token the sharing token associated with the shared pet record
 * @param recordId the ID of the record to which the attachment belongs
 * @param attachmentId the ID of the attachment for which to generate the download URL
 * @returns the download URL for the shared attachment
 */
export const getSharedAttachment = async (
  token: string,
  recordId: string,
  attachmentId: string,
) => {
  const response = await axiosInstance.get(
    `/api/shares/${token}/records/${recordId}/attachments/${attachmentId}`,
  );
  return response.data;
};
