import type { UserAccount } from "../pages/user-management";
import { UserRow } from "./user-row";

interface FilterableUserTableProps {
  paginated: UserAccount[];
  setSelected: (user: UserAccount) => void;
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
            <th className="px-4 py-5 text-left text-sm font-semibold text-zinc-500">
              User
            </th>
            <th className="px-4 py-5 text-left text-sm font-semibold text-zinc-500">
              Role
            </th>
            <th className="px-4 py-5 text-left text-sm font-semibold text-zinc-500">
              Status
            </th>
            <th className="px-4 py-5 text-left text-sm font-semibold text-zinc-500">
              Organization / Office
            </th>
            <th className="px-4 py-5 text-left text-sm font-semibold text-zinc-500">
              Joined on
            </th>
            <th className="px-4 py-5 text-left text-sm font-semibold text-zinc-500">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-200 bg-white">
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
