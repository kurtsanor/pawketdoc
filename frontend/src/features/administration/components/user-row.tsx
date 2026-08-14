import { formatDisplayDate } from "@/utils/dateFormatter";
import {
  IconStethoscope,
  IconBuilding,
  IconShieldCheck,
  IconUser,
  IconBan,
  IconCheck,
} from "@tabler/icons-react";
import type { Role, Status } from "../pages/user-management";

interface UserRowProps {
  user: {
    id: string;
    name: string;
    email: string;
    role: Role;
    status: Status;
    organization?: string;
    lguOffice?: string;
    licenseNumber?: string;
    createdAt: string;
    lastActive: string;
  };
  setSelected: (user: UserRowProps["user"]) => void;
}

/**
 * Table row component that displays information about a user, including their name, email, role, status, organization or LGU office, and last active date. It also provides buttons for suspending or verifying the user.
 * @param param0 the props for the UserRow component, including the user details and a callback function for setting the selected user.
 * @returns the rendered UserRow component.
 */
export const UserRow = ({ user, setSelected }: UserRowProps) => {
  return (
    <tr
      key={user.id}
      className="hover:bg-off-white cursor-pointer"
      onClick={() => setSelected(user)}
    >
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-off-white text-zinc-700">
            {user.role === "vet" ? (
              <IconStethoscope size={22} />
            ) : user.role === "lgu" ? (
              <IconBuilding size={22} />
            ) : user.role === "admin" ? (
              <IconShieldCheck size={22} />
            ) : (
              <IconUser size={22} />
            )}
          </div>
          <div className="min-w-0">
            <p className="truncate font-semibold">{user.name}</p>
            <p className="truncate text-sm text-zinc-500">{user.email}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-3">
        <span className="text-sm capitalize text-zinc-700">{user.role}</span>
      </td>
      <td className="px-4 py-3">
        <span
          className={`text-sm font-medium capitalize ${
            user.status === "active"
              ? "text-emerald-700"
              : user.status === "suspended"
                ? "text-red-700"
                : "text-amber-700"
          }`}
        >
          {user.status}
        </span>
      </td>
      <td className="hidden px-4 py-3 text-sm text-zinc-600 sm:table-cell">
        {user.organization ?? user.lguOffice ?? "—"}
      </td>
      <td className="hidden px-4 py-3 text-sm text-zinc-600 md:table-cell">
        {formatDisplayDate(user.lastActive)}
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center justify-end gap-2">
          <button
            className="rounded-md p-1 text-red-800 transition-colors hover:bg-off-white"
            title="Suspend"
            onClick={(e) => {
              e.stopPropagation();
              // suspend logic
            }}
          >
            <IconBan size={18} />
          </button>
          <button
            className="rounded-md p-1 text-emerald-800 transition-colors hover:bg-off-white"
            title="Verify"
            onClick={(e) => {
              e.stopPropagation();
              // verify logic
            }}
          >
            <IconCheck size={18} />
          </button>
        </div>
      </td>
    </tr>
  );
};
