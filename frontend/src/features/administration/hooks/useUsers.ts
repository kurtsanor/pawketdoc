import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../api/get-users";

/**
 * Hook to fetch a paginated list of users from the backend API.
 * @param param0 the page number and limit for pagination (optional)
 * @returns the paginated list of users along with pagination information
 */
export const useUsers = ({
  page,
  limit,
}: {
  page?: number;
  limit?: number;
}) => {
  return useQuery({
    queryKey: ["users", { page, limit }],
    queryFn: () => getUsers(page, limit),
  });
};
