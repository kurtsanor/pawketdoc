import type { PendingAccount } from "../pages/admin-verification";
import { VerificationCardGrid } from "./verification-card-grid";
import { VerificationCardList } from "./verification-card-list";

interface VerificationToggleableDisplayProps {
  filtered: PendingAccount[];
  layoutMode: "grid" | "list";
  setSelected: (account: PendingAccount) => void;
}

/**
 * A toggleable display component that renders a list of pending account verifications in either a grid or list layout,
 * based on the provided layoutMode prop.
 *
 * It accepts an array of filtered pending accounts and a callback function to set
 * the selected account when a card is clicked.
 *
 * @param param0 the props for the VerificationToggleableDisplay component, including the filtered pending accounts, layout mode, and a callback function for setting the selected account.
 * @returns the rendered VerificationToggleableDisplay component.
 */
export const VerificationToggleableDisplay = ({
  filtered,
  layoutMode,
  setSelected,
}: VerificationToggleableDisplayProps) => {
  return (
    <div
      className={`mt-5 ${
        layoutMode === "grid" ? "grid grid-cols-3 gap-4" : "flex flex-col gap-3"
      }`}
    >
      {filtered.map((acc) =>
        layoutMode === "grid" ? (
          <VerificationCardGrid
            key={acc.id}
            account={acc}
            onView={() => setSelected(acc)}
          />
        ) : (
          <VerificationCardList
            key={acc.id}
            account={acc}
            onView={() => setSelected(acc)}
          />
        ),
      )}
    </div>
  );
};
