import type { Pet } from "@/features/pet/types/pet.types";
import { RecordRow } from "./record-row";

interface RecordTableProps {
  records: {
    _id: string;
    title: string;
    type: string;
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
      <table className="min-w-full sm:min-w-[30rem]">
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
              <td
                colSpan={3}
                className="px-4 py-10 text-center text-sm text-zinc-500"
              >
                No health records found.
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
