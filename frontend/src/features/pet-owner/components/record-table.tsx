import { RecordRow } from "./record-row";

interface RecordTableProps {
  records: {
    pet: string;
    action: string;
    date: string;
    type: string;
  }[];
}

/**
 * Represents a table displaying health records for pets, including the pet's name, action/service performed, and the date of the record.
 * @param param0 The records to display in the table.
 * @returns The rendered RecordTable component.
 */
export const RecordTable = ({ records }: RecordTableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full rounded-md">
        <thead className="bg-off-white">
          <tr>
            <th className="px-4 py-3.5 text-left text-sm font-semibold text-zinc-500">
              Pet
            </th>
            <th className="px-4 py-3.5 text-left text-sm font-semibold text-zinc-500">
              Action / Service
            </th>
            <th className="px-4 py-3.5 text-right text-sm font-semibold text-zinc-500">
              Date
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-200 bg-white">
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
              <RecordRow
                key={`${record.pet}-${record.action}`}
                record={record}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
