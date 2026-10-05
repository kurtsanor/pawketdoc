import EmptyPlaceholder from "@/shared/components/empty-placeholder";
import { useUnverifiedUsers } from "../hooks/useUnverifiedUsers";
import { VerificationCardGrid } from "./verification-card-grid";
import { VerificationCardList } from "./verification-card-list";

interface VerificationToggleableDisplayProps {
  layoutMode: "grid" | "list";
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
  layoutMode,
}: VerificationToggleableDisplayProps) => {
  const { data, isLoading } = useUnverifiedUsers();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!data?.data?.length) {
    return (
      <EmptyPlaceholder
        title="No verifications yet"
        description="There are no pending vet or LGU verification requests to review right now."
      />
    );
  }

  return (
    <div
      className={`mt-5 ${
        layoutMode === "grid" ? "grid grid-cols-3 gap-4" : "flex flex-col gap-3"
      }`}
    >
      {data.data.map((detail) =>
        layoutMode === "grid" ? (
          <VerificationCardGrid key={detail._id} details={detail} />
        ) : (
          <VerificationCardList key={detail._id} details={detail} />
        ),
      )}
    </div>
  );
};
