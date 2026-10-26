import { useState } from "react";
import toast from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { PHILIPPINE_LOCATION_OPTIONS } from "@/features/auth/constants/philippine-locations";
import { updateMyProfile } from "../api/update-my-profile";

type Props = {
  initial: { firstName: string; lastName: string; location: string };
  onDone: () => void;
};

/** Lets an owner correct their name and location (RA 10173 right to correct). */
export const EditProfileForm = ({ initial, onDone }: Props) => {
  const queryClient = useQueryClient();
  const [firstName, setFirstName] = useState(initial.firstName);
  const [lastName, setLastName] = useState(initial.lastName);
  const [location, setLocation] = useState(initial.location);

  const mutation = useMutation({
    mutationFn: updateMyProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["me"] });
      toast.success("Profile updated.");
      onDone();
    },
    onError: () => toast.error("We could not update your profile."),
  });

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !location) {
      toast.error("Please fill in all fields.");
      return;
    }
    mutation.mutate({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      location,
    });
  };

  const inputClass =
    "w-full rounded-md border border-neutral-300 px-3 py-2 text-sm";

  return (
    <form onSubmit={submit} className="space-y-4 border-b border-neutral-200 py-6">
      <label className="block text-sm">
        <span className="mb-1 block font-medium text-zinc-600">First name</span>
        <input
          className={inputClass}
          value={firstName}
          maxLength={100}
          onChange={(e) => setFirstName(e.target.value)}
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block font-medium text-zinc-600">Last name</span>
        <input
          className={inputClass}
          value={lastName}
          maxLength={100}
          onChange={(e) => setLastName(e.target.value)}
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block font-medium text-zinc-600">
          City / Municipality
        </span>
        <select
          className={inputClass}
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
          {!PHILIPPINE_LOCATION_OPTIONS.includes(
            location as (typeof PHILIPPINE_LOCATION_OPTIONS)[number],
          ) && <option value={location}>{location}</option>}
          {PHILIPPINE_LOCATION_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={mutation.isPending}
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
        >
          {mutation.isPending ? "Saving..." : "Save changes"}
        </button>
        <button
          type="button"
          onClick={onDone}
          className="rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium text-zinc-700"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};
