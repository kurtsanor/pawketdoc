import type { Pet } from "@/features/pet/types/pet.types";
import { formatDate } from "@/utils/dateFormatter";
import { IconCalendar } from "@tabler/icons-react";

interface RecordRowProps {
  record: {
    _id: string;
    title: string;
    type: string;
    recordDate: string;
    pet: Pick<Pet, "_id" | "name" | "photoUrl">;
  };
}

/**
 * Represents a single row in the health records table, displaying information about a specific record.
 * @param param0 The record data to display.
 * @returns The rendered RecordRow component.
 */
export const RecordRow = ({ record }: RecordRowProps) => {
  return (
    <tr className="cursor-pointer transition-colors hover:bg-off-white">
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full bg-neutral-200">
            <img
              src={record.pet.photoUrl}
              alt={record.pet.name}
              className="h-full w-full object-fill"
            />
          </div>

          <span className="font-semibold text-zinc-900">{record.pet.name}</span>
        </div>
      </td>

      <td className="px-4 py-3 text-sm text-zinc-600">{record.title}</td>

      <td className="px-4 py-3 text-right">
        <span className="inline-flex items-center gap-1 text-sm text-zinc-500">
          <IconCalendar className="h-3.5 w-3.5" />
          {formatDate(record.recordDate)}
        </span>
      </td>
    </tr>
  );
};
