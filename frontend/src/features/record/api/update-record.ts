import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/shared/types/api-response";
import type { Record } from "../types/record.types";

export type UpdateRecordPayload = Partial<
  Pick<
    Record,
    | "title"
    | "recordDate"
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
