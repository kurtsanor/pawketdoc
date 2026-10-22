import type { Pet } from "@/features/pet/types/pet.types";
import { RecordRow } from "./record-row";

interface RecordTableProps {
  records: {
    _id: string;
    title: string;
    recordDate: string;
    pet: Pick<Pet, "_id" | "name" | "photoUrl">;
  }[];
}

/**
 * Represents a table displaying health records for pets, including the pet's name, action/service performed, and the date of the record.
 * @param param0 The records to display in the table.
 * @returns The rendered RecordTable component.
 */
export const RecordTable = ({ records }: RecordTableProps) => {
  return (
    <div className="mt-1 overflow-x-auto rounded-md border border-neutral-200">
      <table className="w-full min-w-full table-fixed sm:min-w-120">
        <colgroup>
          <col className="w-[30%]" />
          <col className="w-[45%]" />
          <col className="w-[25%]" />
        </colgroup>
        <thead className="bg-off-white">
          <tr>
            <th className="border-r border-neutral-100 p-3 text-left font-semibold tracking-tight">
              Pet
            </th>
            <th className="border-r border-neutral-100 p-3 text-left font-semibold tracking-tight">
              Subject
            </th>
            <th className="border-r border-neutral-100 p-3 text-left font-semibold tracking-tight">
              Date
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100 bg-white">
          {records.length === 0 ? (
            <tr>
              <td colSpan={3} className="px-6 py-8">
                <div className="flex min-h-48 flex-col items-center justify-center text-center">
                  <img
                    src="/empty-state-illustration.svg"
                    alt=""
                    aria-hidden="true"
                    className="mb-4 h-24 w-24"
                  />
                  <p className="font-semibold text-zinc-900">
                    No recent records
                  </p>
                  <p className="mt-1 max-w-64 text-sm text-zinc-500">
                    Your pets&apos; visits and completed treatments will appear
                    here.
                  </p>
                </div>
              </td>
            </tr>
          ) : (
            records.map((record) => (
              <RecordRow key={record._id} record={record} />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
