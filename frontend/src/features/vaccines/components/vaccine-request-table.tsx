import { useState } from "react";
import { useVaccineRequests } from "../hooks/useVaccineRequests";
import { useProcessVaccineRequest } from "../hooks/useProcessVaccineRequest";
import { VaccineRequestModal } from "./modals/vaccine-request-modal";
import type { VaccineRequest } from "../types/vaccine.types";

/**
 * Displays pending vaccine requests and opens them for admin review.
 * @returns the pending request table
 */
export const VaccineRequestTable = () => {
  const { data, isLoading, isError, refetch } = useVaccineRequests();
  const { mutateAsync: processRequest } = useProcessVaccineRequest();
  const [request, setRequest] = useState<VaccineRequest>();

  return (
    <div className="mt-8">
      <h2 className="text-lg font-semibold">Pending Vaccine Requests</h2>
      {isLoading ? <p className="mt-3">Loading requests...</p> : isError ? <p role="alert" className="mt-3 text-red-error">Unable to load requests. <button type="button" className="underline" onClick={() => refetch()}>Retry</button></p> : (
        <div className="mt-3 overflow-x-auto rounded-md border border-neutral-200">
          <table className="min-w-full text-sm">
            <thead className="bg-off-white"><tr>{["Vaccine", "Species", "Manufacturers", "Requested by", "Requested at", "Actions"].map((label) => <th key={label} className="p-3 text-left font-semibold">{label}</th>)}</tr></thead>
            <tbody className="divide-y divide-neutral-100">
              {!data?.data?.length && <tr><td colSpan={6} className="p-6 text-center text-zinc-500">No pending requests.</td></tr>}
              {data?.data?.map((item) => <tr key={item._id}>
                <td className="p-3">{item.vaccineName}</td>
                <td className="p-3">{item.species}</td>
                <td className="p-3">{item.manufacturerIds.map((maker) => maker.manufacturerName).join(", ")}</td>
                <td className="p-3">{item.requestedBy ? `${item.requestedBy.firstName} ${item.requestedBy.lastName}` : "Unavailable"}</td>
                <td className="p-3">{new Date(item.requestedAt).toLocaleString()}</td>
                <td className="p-3"><button type="button" className="rounded-md bg-accent px-3 py-2 text-white" onClick={() => setRequest(item)}>Process</button></td>
              </tr>)}
            </tbody>
          </table>
        </div>
      )}
      {request && <VaccineRequestModal
        key={request._id}
        species={request.species}
        initialValues={{ vaccineName: request.vaccineName, species: request.species, manufacturerIds: request.manufacturerIds.filter((item) => item.isActive).map((item) => item._id) }}
        onClose={() => setRequest(undefined)}
        onSubmit={async (payload, _manufacturers, decision = "APPROVE") => { await processRequest({ vaccineId: request._id, payload: { ...payload, decision } }); }}
      />}
    </div>
  );
};
