import { useQuery } from "@tanstack/react-query";
import { keepPreviousData } from "@tanstack/react-query";
import { getUsers } from "../api/get-users";

/**
 * Hook to fetch a paginated list of users from the backend API.
 * @param param0 the page number and limit for pagination (optional)
 * @returns the paginated list of users along with pagination information
 */
export const useUsers = ({
  page,
  limit,
  search,
  role,
}: {
  page?: number;
  limit?: number;
  search?: string;
  role?: "OWNER" | "VETERINARIAN" | "LGU" | "ADMIN" | "ALL";
}) => {
  return useQuery({
    queryKey: ["users", { page, limit, search, role }],
    queryFn: () => getUsers(page, limit, search, role),
    placeholderData: keepPreviousData,
  });
};
