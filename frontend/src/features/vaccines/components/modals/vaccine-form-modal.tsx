import { IconArrowLeft, IconVaccine } from "@tabler/icons-react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/shared/components/button";
import { useCreateVaccine } from "../../hooks/useCreateVaccine";
import { useManufacturers } from "../../hooks/useManufacturers";
import { useUpdateVaccine } from "../../hooks/useUpdateVaccine";
import type { ManagedVaccine } from "../../types/vaccine.types";

type VaccineFormValues = {
  vaccineName: string;
  species: "Dog" | "Cat";
  manufacturerIds: string[];
  isVerified: boolean;
  isActive: boolean;
};

export interface VaccineFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  vaccine?: ManagedVaccine;
}

const inputClassName =
  "w-full rounded-md border border-neutral-300 bg-white px-4 py-2 text-base font-normal text-zinc-900 placeholder:font-normal placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3 disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:text-zinc-400";

/**
 * Modal component for adding a new vaccine or editing an existing one. The name and species of a vaccine that is already used in vaccination records cannot be changed, so those fields are locked and the vaccine can be deactivated instead.
 * @param param0 the props for the VaccineFormModal component, including the vaccine to edit when editing.
 * @returns the rendered VaccineFormModal component.
 */
export const VaccineFormModal = ({
  isOpen,
  onClose,
  vaccine,
}: VaccineFormModalProps) => {
  const isEditMode = Boolean(vaccine);
  const isLocked = Boolean(vaccine && vaccine.recordCount > 0);
  const { mutateAsync: create, isPending: isCreating } = useCreateVaccine();
  const { mutateAsync: update, isPending: isUpdating } = useUpdateVaccine();
  const {
    data: manufacturerResponse,
    isLoading: manufacturersLoading,
    isError: manufacturersError,
    refetch: retryManufacturers,
  } = useManufacturers();
  const manufacturers = manufacturerResponse?.data ?? [];

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<VaccineFormValues>({
    defaultValues: {
      vaccineName: vaccine?.vaccineName ?? "",
      species: vaccine?.species ?? "Dog",
      manufacturerIds:
        vaccine?.manufacturerIds
          .filter((manufacturer) => manufacturer.isActive)
          .map((manufacturer) => manufacturer._id) ?? [],
      isVerified: vaccine?.isVerified ?? false,
      isActive: vaccine?.isActive ?? true,
    },
  });

  const submitForm = async (data: VaccineFormValues) => {
    const payload = {
      vaccineName: isLocked ? vaccine!.vaccineName : data.vaccineName.trim(),
      species: isLocked ? vaccine!.species : data.species,
      manufacturerIds: data.manufacturerIds,
      isVerified: data.isVerified,
      isActive: isEditMode ? data.isActive : true,
    };

    try {
      if (vaccine) {
        await update({ vaccineId: vaccine._id, payload });
      } else {
        await create(payload);
      }
      onClose();
    } catch (error) {
      const response = (
        error as { response?: { status?: number; data?: { message?: string } } }
      ).response;
      if (response?.status === 409) {
        setError("vaccineName", { message: response.data?.message });
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-black/50 p-4">
      <div
        className="relative z-10 flex max-h-[90vh] w-full max-w-xl flex-col gap-5 overflow-x-hidden overflow-y-auto rounded-md bg-white p-4 shadow-2xl animate-[modalSlideDown_0.2s_cubic-bezier(0.16,1,0.3,1)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative flex flex-col items-center pt-1 text-center">
          <button
            type="button"
            onClick={onClose}
            className="absolute left-0 top-0 rounded-lg p-1 text-zinc-600 transition-colors hover:text-zinc-900"
            aria-label="Go back"
          >
            <IconArrowLeft size={20} />
          </button>

          <h3 className="text-lg font-semibold text-zinc-900 sm:text-2xl">
            {isEditMode ? "Edit Vaccine" : "Add Vaccine"}
          </h3>
          <p className="mt-1 max-w-sm text-sm text-zinc-500 sm:text-base">
            {isEditMode
              ? "Update the vaccine details below."
              : "Enter the vaccine details below to make it available in vaccination records."}
          </p>
        </div>

        <form onSubmit={handleSubmit(submitForm)} className="flex flex-col">
          {isLocked && (
            <p className="mb-4 rounded-md bg-neutral-100 px-3 py-2 text-sm text-zinc-600">
              The name and species cannot be changed because this vaccine is
              used in {vaccine!.recordCount} vaccination{" "}
              {vaccine!.recordCount === 1 ? "record" : "records"}. Deactivate it
              instead if it should no longer be used.
            </p>
          )}

          <label className="mb-4 text-sm font-semibold">
            Vaccine Name <span className="text-red-400">*</span>
            <input
              {...register("vaccineName", {
                required: "Vaccine name is required",
                validate: (value) =>
                  value.trim().length > 0 || "Vaccine name is required",
                maxLength: {
                  value: 100,
                  message: "Vaccine name must be 100 characters or fewer",
                },
              })}
              disabled={isLocked}
              className={`${inputClassName} mt-1`}
              placeholder="e.g. Rabies"
            />
            {errors.vaccineName && (
              <ErrorMessage message={errors.vaccineName.message} />
            )}
          </label>

          <label className="mb-4 text-sm font-semibold">
            Species <span className="text-red-400">*</span>
            <select
              {...register("species", { required: "Species is required" })}
              disabled={isLocked}
              className={`${inputClassName} mt-1`}
            >
              <option value="Dog">Dog</option>
              <option value="Cat">Cat</option>
            </select>
            {errors.species && <ErrorMessage message={errors.species.message} />}
          </label>

          <div className="mb-4 text-sm font-semibold">
            Manufacturers <span className="text-red-400">*</span>
            <Controller
              control={control}
              name="manufacturerIds"
              rules={{
                validate: (value) =>
                  value.length > 0 || "Select at least one manufacturer",
              }}
              render={({ field }) => (
                <div className="mt-1 flex max-h-48 flex-col gap-1 overflow-y-auto rounded-md border border-neutral-300 p-2">
                  {manufacturersLoading && (
                    <p className="px-2 py-1 font-normal text-zinc-500">
                      Loading manufacturers...
                    </p>
                  )}
                  {manufacturersError && (
                    <p role="alert" className="px-2 py-1 font-normal text-red-error">
                      Unable to load manufacturers.{" "}
                      <button
                        type="button"
                        className="underline"
                        onClick={() => retryManufacturers()}
                      >
                        Retry
                      </button>
                    </p>
                  )}
                  {manufacturers.map((manufacturer) => (
                    <label
                      key={manufacturer._id}
                      className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1 font-normal text-zinc-700 hover:bg-zinc-100"
                    >
                      <input
                        type="checkbox"
                        checked={field.value.includes(manufacturer._id)}
                        onChange={(event) =>
                          field.onChange(
                            event.target.checked
                              ? [...field.value, manufacturer._id]
                              : field.value.filter(
                                  (id) => id !== manufacturer._id,
                                ),
                          )
                        }
                        className="accent-accent"
                      />
                      {manufacturer.manufacturerName}
                    </label>
                  ))}
                </div>
              )}
            />
            {errors.manufacturerIds && (
              <ErrorMessage message={errors.manufacturerIds.message} />
            )}
          </div>

          <label className="mb-4 flex cursor-pointer items-start gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              {...register("isVerified")}
              className="mt-1 accent-accent"
            />
            <span>
              Verified
              <span className="block font-normal text-zinc-500">
                Shows a verified badge beside this vaccine in vaccination
                records.
              </span>
            </span>
          </label>

          {isEditMode && (
            <label className="mb-4 flex cursor-pointer items-start gap-2 text-sm font-semibold">
              <input
                type="checkbox"
                {...register("isActive")}
                className="mt-1 accent-accent"
              />
              <span>
                Active
                <span className="block font-normal text-zinc-500">
                  Inactive vaccines cannot be selected for new vaccination
                  records. Existing records are not affected.
                </span>
              </span>
            </label>
          )}

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              onClick={onClose}
              className="bg-zinc-200 font-medium text-zinc-800 hover:bg-zinc-300"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              isLoading={isSubmitting || isCreating || isUpdating}
              disabled={isSubmitting || isCreating || isUpdating}
              icon={<IconVaccine size={16} />}
            >
              {isEditMode ? "Save Changes" : "Create Vaccine"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

const ErrorMessage = ({ message }: { message?: string }) => (
  <span className="mt-1 block text-sm font-normal text-red-error">
    {message}
  </span>
);
