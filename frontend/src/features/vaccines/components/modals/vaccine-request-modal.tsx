import { IconArrowLeft, IconVaccine } from "@tabler/icons-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/shared/components/button";
import { useManufacturers } from "../../hooks/useManufacturers";
import { requestVaccineSchema } from "../../schemas/vaccine.schema";
import type { VaccineDraft, ManufacturerOption, VaccineRequestDecision } from "../../types/vaccine.types";

interface VaccineRequestModalProps {
  onClose: () => void;
  species: "Dog" | "Cat";
  initialValues?: VaccineDraft;
  onSubmit: (draft: VaccineDraft, manufacturers: ManufacturerOption[], decision?: VaccineRequestDecision) => Promise<void> | void;
}

const inputClassName = "mt-1 w-full rounded-md border border-neutral-300 bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3";

/**
 * Modal component for entering or reviewing a vaccine request.
 * @param param0 the pet species, initial request details, and submission callback
 * @returns the rendered request form
 */
export const VaccineRequestModal = ({ onClose, species, initialValues, onSubmit }: VaccineRequestModalProps) => {
  const isReview = Boolean(initialValues);
  const [decision, setDecision] = useState<VaccineRequestDecision>("APPROVE");
  const { data, isLoading, isError, refetch } = useManufacturers();
  const manufacturers = data?.data ?? [];
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<VaccineDraft>({
    resolver: zodResolver(requestVaccineSchema),
    defaultValues: initialValues ?? { vaccineName: "", species, manufacturerIds: [] },
  });

  const submitForm = async (draft: VaccineDraft, decision: VaccineRequestDecision = "APPROVE") => {
    setDecision(decision);
    try {
      await onSubmit({ ...draft, species: isReview ? draft.species : species }, manufacturers.filter((item) => draft.manufacturerIds.includes(item._id)), decision);
      onClose();
    } catch (error) {
      const message = (error as { response?: { data?: { message?: string } } }).response?.data?.message;
      setError("root", { message: message || "Unable to save the vaccine. Please try again." });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-black/50 p-4">
      <div className="relative flex max-h-[90vh] w-full max-w-xl flex-col gap-5 overflow-y-auto rounded-md bg-white p-4 shadow-2xl" onClick={(event) => event.stopPropagation()}>
        <div className="relative pt-1 text-center">
          <button type="button" onClick={onClose} disabled={isSubmitting} className="absolute left-0 top-0 p-1 text-zinc-600" aria-label="Go back"><IconArrowLeft size={20} /></button>
          <h3 className="text-lg font-semibold sm:text-2xl">{isReview ? "Process Vaccine Request" : "Submit Vaccine Request"}</h3>
        </div>
        <form onSubmit={handleSubmit((draft) => submitForm(draft))} className="flex flex-col gap-4">
          <p className="rounded-md bg-neutral-100 px-3 py-2 text-sm text-zinc-600">
            {isReview ? "Approve to add this vaccine as active and verified, or reject to list it as inactive and unverified. The original record will keep its recorded details." : "This vaccine will only be used in this record. It cannot be selected for other records until verified by an admin."}
          </p>
          <label className="text-sm font-semibold">
            Vaccine Name <span className="text-red-400">*</span>
            <input {...register("vaccineName")} className={`${inputClassName} font-normal`} placeholder="e.g. Rabies" />
            {errors.vaccineName && <span className="text-red-error">{errors.vaccineName.message}</span>}
          </label>
          <label className="text-sm font-semibold">
            Species
            {isReview ? <select {...register("species")} className={`${inputClassName} font-normal`}><option value="Dog">Dog</option><option value="Cat">Cat</option></select> : <input value={species} disabled className="mt-1 w-full cursor-not-allowed rounded-md border border-neutral-300 bg-neutral-100 px-4 py-2 font-normal text-zinc-500" />}
          </label>
          <div className="text-sm font-semibold">
            Manufacturers <span className="text-red-400">*</span>
            <div className="mt-1 max-h-48 overflow-y-auto rounded-md border border-neutral-300 p-2">
              {isLoading && <p>Loading manufacturers...</p>}
              {isError && <p role="alert" className="text-red-error">Unable to load manufacturers. <button type="button" onClick={() => refetch()} className="underline">Retry</button></p>}
              {manufacturers.map((item) => <label key={item._id} className="flex items-center gap-2 p-1 font-normal"><input type="checkbox" value={item._id} {...register("manufacturerIds")} className="accent-accent" />{item.manufacturerName}</label>)}
            </div>
            {errors.manufacturerIds && <span className="text-red-error">{errors.manufacturerIds.message}</span>}
          </div>
          {errors.root && <p role="alert" className="text-sm text-red-error">{errors.root.message}</p>}
          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" onClick={onClose} disabled={isSubmitting} className="bg-zinc-200 text-zinc-800">Cancel</Button>
            {isReview && <Button type="button" onClick={handleSubmit((draft) => submitForm(draft, "REJECT"))} isLoading={isSubmitting && decision === "REJECT"} disabled={isSubmitting || isLoading || isError} className="bg-red-error hover:bg-red-700">Reject</Button>}
            <Button type="submit" isLoading={isSubmitting && decision === "APPROVE"} disabled={isSubmitting || isLoading || isError} icon={<IconVaccine size={16} />}>{isReview ? "Approve" : "Add Vaccine"}</Button>
          </div>
        </form>
      </div>
    </div>
  );
};
