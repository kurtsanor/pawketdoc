import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { Record } from "../types/record.types";

export type UpdateRecordPayload = Partial<
  Pick<
    Record,
    | "title"
    | "recordDate"
    | "weight"
    | "notes"
    | "vaccineName"
    | "manufacturer"
    | "batchNumber"
    | "nextDueDate"
    | "findings"
    | "diagnosis"
    | "treatmentName"
    | "description"
    | "medicationName"
    | "dosage"
    | "frequency"
    | "duration"
    | "testName"
    | "results"
    | "procedureName"
    | "procedureType"
    | "symptoms"
    | "category"
  >
>;

export type UpdateRecordRequest = {
  recordId: string;
  payload: UpdateRecordPayload;
};

/**
 * Updates a record by its ID with the provided payload.
 * @param param0 the record ID and the payload containing the fields to be updated
 * @returns the response data from the server after updating the record
 */
export const updateRecord = async ({
  recordId,
  payload,
}: UpdateRecordRequest): Promise<ApiResponse<Record>> => {
  const response = await axiosInstance.patch(
    `/api/records/${recordId}`,
    payload,
  );
  return response.data;
};
