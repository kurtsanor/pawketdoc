/**
 * Represents a generic API response structure.
 * @template T - The type of the data contained in the response.
 */
export interface ApiResponse<T> {
  status: "success" | "error";
  message: string;
  data?: T;
}
