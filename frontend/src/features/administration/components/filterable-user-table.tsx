import type { UserAccount } from "../pages/user-management";
import type { UnverifiedUser } from "../types/administration.types";
import { UserRow } from "./user-row";

interface FilterableUserTableProps {
  paginated: UnverifiedUser[];
  setSelected: (user: UnverifiedUser) => void;
}

/**
 * A filterable user table component that displays a list of users in a table format, including their name, email, role, status, organization or LGU office, and joined date. It also provides a callback function for setting the selected user when a row is clicked.
 * @param param0 The props for the FilterableUserTable component.
 * @returns The rendered FilterableUserTable component.
 */
export const FilterableUserTable = ({
  paginated,
  setSelected,
}: FilterableUserTableProps) => {
  return (
    <div className="mt-5 overflow-hidden rounded-md border-neutral-200">
      <table className="min-w-full">
        <thead className="bg-off-white">
          <tr>
            <th className="p-3 text-left font-semibold tracking-tight border-r border-neutral-100">
              Full Name
            </th>
            <th className="p-3 text-left font-semibold tracking-tight border-r border-neutral-100">
              Role
            </th>
            <th className="p-3 text-left font-semibold tracking-tight border-r border-neutral-100">
              Status
            </th>
            <th className="p-3 text-left font-semibold tracking-tight border-r border-neutral-100">
              Clinic / Office
            </th>
            <th className="p-3 text-left font-semibold tracking-tight border-r border-neutral-100">
              Joined on
            </th>
            <th className="p-3 text-left font-semibold tracking-tight">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100 bg-white">
          {paginated.length === 0 ? (
            <tr>
              <td
                colSpan={6}
                className="px-4 py-10 text-center text-sm text-zinc-500"
              >
                No users found.
              </td>
            </tr>
          ) : (
            paginated.map((user) => (
              <UserRow user={user} setSelected={setSelected} />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
