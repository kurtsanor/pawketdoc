import { formatDisplayDate } from "@/utils/dateFormatter";
import { IconCircleCheck, IconCircleX } from "@tabler/icons-react";
import type { Role, Status } from "../pages/user-management";
import type { UnverifiedUser } from "../types/administration.types";

interface UserRowProps {
  user: UnverifiedUser;
  setSelected: (user: UserRowProps["user"]) => void;
}

const backgroundColors = ["0D8ABC", "FF6B6B", "FFD93D", "6BCB77", "4D96FF"];

/**
 * Table row component that displays information about a user, including their name, email, role, status, organization or LGU office, and last active date. It also provides buttons for enabling or disabling the user account.
 * @param param0 the props for the UserRow component, including the user details and a callback function for setting the selected user.
 * @returns the rendered UserRow component.
 */
export const UserRow = ({ user, setSelected }: UserRowProps) => {
  const isActive = user.enabled === true;

  return (
    <tr
      key={user._id}
      className="cursor-pointer hover:bg-off-white"
      onClick={() => setSelected(user)}
    >
      <td className="p-2">
        <div className="flex items-center gap-3">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-neutral-200">
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.firstName + " " + user.lastName)}&background=${backgroundColors[Math.floor(Math.random() * backgroundColors.length)]}&color=fff&size=32`}
              alt={user.firstName}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="min-w-0">
            <p className="truncate font-semibold">
              {user.firstName} {user.lastName}
            </p>
            <p className="truncate text-sm text-zinc-500">{user.email}</p>
          </div>
        </div>
      </td>

      <td className="px-4 py-3">
        <span className="w-fit rounded-full bg-neutral-200 px-2.5 py-0.5 text-sm font-semibold capitalize">
          {user.role}
        </span>
      </td>

      <td className="px-4 py-3">
        <span
          className={`font-medium capitalize ${
            user.enabled === true
              ? "text-emerald-700"
              : user.enabled === false
                ? "text-red-700"
                : "text-amber-700"
          }`}
        >
          {user.enabled === true
            ? "Active"
            : user.enabled === false
              ? "Suspended"
              : "Pending"}
        </span>
      </td>

      <td className="hidden px-4 py-3 sm:table-cell">
        {user.clinicName ?? "—"}
      </td>

      <td className="hidden px-4 py-3 md:table-cell">
        {formatDisplayDate(user.createdAt)}
      </td>

      <td className="px-4 py-3">
        <div className="flex items-center justify-end gap-2">
          {isActive ? (
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 hover:text-red-800"
              title="Disable account"
              onClick={(e) => {
                e.stopPropagation();
                // disable account logic
              }}
            >
              <IconCircleX size={17} />
              <span>Disable</span>
            </button>
          ) : (
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium text-emerald-700 transition-colors hover:bg-emerald-50 hover:text-emerald-800"
              title="Enable account"
              onClick={(e) => {
                e.stopPropagation();
                // enable account logic
              }}
            >
              <IconCircleCheck size={17} />
              <span>Enable</span>
            </button>
          )}
        </div>
      </td>
    </tr>
  );
};
