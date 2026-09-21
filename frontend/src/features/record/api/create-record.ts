import axiosInstance from "@/lib/axios";
import type { RecordSchema } from "../schemas/record.schema";
import type { ApiResponse } from "@/shared/types/api-response";
import type { Record } from "../types/record.types";

/**
 * Creates a new record for a pet.
 * @param payload the record data to be sent to the server, conforming to the RecordSchema.
 * @returns the response data from the server after creating the record.
 */
export const createRecord = async (
  payload: RecordSchema & { petId: string },
): Promise<ApiResponse<Record>> => {
  const response = await axiosInstance.post("/api/records", payload);
  return response.data;
};
