import { IconCalendar } from "@tabler/icons-react";

interface RecordRowProps {
  record: {
    pet: string;
    petImage?: string;
    action: string;
    date: string;
    type: string;
  };
}

/**
 * Represents a single row in the health records table, displaying information about a specific record.
 * @param param0 The record data to display.
 * @returns The rendered RecordRow component.
 */
export const RecordRow = ({ record }: RecordRowProps) => {
  return (
    <tr
      key={`${record.pet}-${record.action}`}
      className="cursor-pointer transition-colors hover:bg-off-white"
    >
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full bg-neutral-200">
            <img
              src={"/src/assets/cat.jpg"}
              alt={record.pet}
              className="h-full w-full object-fill"
            />
          </div>

          <span className="font-semibold text-zinc-900">{record.pet}</span>
        </div>
      </td>

      <td className="px-4 py-3 text-sm text-zinc-600">{record.action}</td>

      <td className="px-4 py-3 text-right">
        <span className="inline-flex items-center gap-1 text-sm text-zinc-500">
          <IconCalendar className="h-3.5 w-3.5" />
          {record.date}
        </span>
      </td>
    </tr>
  );
};
