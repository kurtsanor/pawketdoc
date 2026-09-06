import {
  IconUser,
  IconAt,
  IconMapPin,
  IconBuildingHospital,
  IconId,
  IconCheck,
} from "@tabler/icons-react";
import { DetailRow } from "./detail-row";
import type { UnverifiedUser } from "../types/administration.types";

interface VerificationDetailsProps {
  user: UnverifiedUser;
}

/**
 * A component that displays the details of a pending account verification, including the applicant's name, email, location, clinic name, license number, and verification status.
 * @param param0 the props for the VerificationDetails component, including the details of the pending account verification.
 * @returns the rendered VerificationDetails component.
 */
export const VerificationDetails = ({ user }: VerificationDetailsProps) => {
  return (
    <>
      <div className="p-4 pb-0">
        <div className="mb-3 flex items-center gap-2">
          <h2 className="font-semibold tracking-tight text-lg">
            Applicant Details
          </h2>
        </div>

        <div className="space-y-4">
          <DetailRow
            icon={<IconUser size={15} />}
            label="Full Name"
            value={`${user.firstName} ${user.lastName}`}
          />

          <DetailRow
            icon={<IconAt size={15} />}
            label="Email"
            value={user.email || "N/A"}
          />

          <DetailRow
            icon={<IconMapPin size={15} />}
            label="Location"
            value={`${user.location || "N/A"}`}
          />

          <DetailRow
            icon={<IconBuildingHospital size={15} />}
            label="Clinic Name"
            value={user.clinicName || "N/A"}
          />

          <DetailRow
            icon={<IconId size={15} />}
            label="License No."
            value={user.veterinaryLicenseNumber || "N/A"}
          />

          <DetailRow
            icon={<IconCheck size={15} />}
            label="Verification"
            value="Pending"
          />
        </div>
      </div>
      {/* Note */}
      <div className="flex-1 p-4">
        <div className="mb-1 flex items-center gap-2">
          <h2 className="font-semibold text-lg tracking-tight">Note</h2>
        </div>

        <div className="relative">
          <textarea
            maxLength={250}
            placeholder="Add internal notes about this application..."
            className="h-28 w-full resize-none rounded-md border border-neutral-200 bg-neutral-50 p-3 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-accent focus:ring-1 focus:ring-accent"
          />

          <span className="absolute bottom-2 right-3 text-xs text-zinc-400">
            0/250
          </span>
        </div>
      </div>
    </>
  );
};
