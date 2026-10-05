import { formatDisplayDate } from "@/utils/dateFormatter";
import { userImages } from "@/shared/constants/user-images";
import {
  IconCircleCheck,
  IconCircleX,
  IconDotsVertical,
} from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import type { UnverifiedUser } from "../types/user.types";

interface UserRowProps {
  user: UnverifiedUser;
  onToggleStatus: (userId: string, isActive: boolean) => void;
}

/**
 * Table row component that displays information about a user, including their name, email, role, status, organization or LGU office, and last active date. It also provides buttons for enabling or disabling the user account.
 * @param param0 the props for the UserRow component, including the user details and a callback function for setting the selected user.
 * @returns the rendered UserRow component.
 */
export const UserRow = ({ user, onToggleStatus }: UserRowProps) => {
  const isActive = user.enabled === true;
  const userImage = userImages[Math.floor(Math.random() * userImages.length)];
  const [isActionMenuOpen, setIsActionMenuOpen] = useState(false);
  const actionMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        actionMenuRef.current &&
        !actionMenuRef.current.contains(event.target as Node)
      ) {
        setIsActionMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsActionMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <tr key={user._id} className="cursor-pointer hover:bg-off-white">
      <td className="p-2">
        <div className="flex items-center gap-3">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-neutral-200">
            <img
              src={userImage}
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
        <span className="w-fit rounded-full bg-neutral-100 px-2.5 py-0.5 text-sm font-medium lowercase first-letter:uppercase">
          {user.role}
        </span>
      </td>

      <td className="px-4 py-3 text-sm ">
        <div className="flex items-center gap-2">
          <div
            className={`rounded-full w-2 h-2 ${user.enabled === true ? "bg-green-700" : "bg-red-700"} `}
          ></div>
          <span>
            {user.enabled === true
              ? "Active"
              : user.enabled === false
                ? "Suspended"
                : "Pending"}
          </span>
        </div>
      </td>

      <td className="hidden px-4 py-3 sm:table-cell text-sm">
        {user.clinicName ?? "-"}
      </td>

      <td className="hidden px-4 py-3 md:table-cell text-sm">
        {formatDisplayDate(user.createdAt)}
      </td>

      <td className="px-4 py-3">
        <div
          ref={actionMenuRef}
          className="relative flex justify-center"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            aria-label={`Open actions for ${user.firstName} ${user.lastName}`}
            aria-expanded={isActionMenuOpen}
            aria-haspopup="menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-1"
            onClick={() => setIsActionMenuOpen((open) => !open)}
          >
            <IconDotsVertical size={19} />
          </button>

          {isActionMenuOpen && (
            <div
              className="absolute right-0 top-9 z-20 min-w-40 rounded-md border border-neutral-200 bg-white p-1 shadow-md"
              role="menu"
            >
              <button
                type="button"
                role="menuitem"
                className={`flex w-full items-center gap-2 rounded px-2.5 py-2 text-left text-sm font-medium transition-colors focus:outline-none ${
                  isActive
                    ? "text-red-700 hover:bg-red-50 hover:text-red-800"
                    : "text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800"
                }`}
                onClick={() => {
                  setIsActionMenuOpen(false);
                  onToggleStatus(user._id, isActive);
                }}
              >
                {isActive ? (
                  <>
                    <IconCircleX size={17} />
                    Disable
                  </>
                ) : (
                  <>
                    <IconCircleCheck size={17} />
                    Enable
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </td>
    </tr>
  );
};
