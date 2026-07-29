import { IconLayoutGrid, IconList } from "@tabler/icons-react";

export type LayoutMode = "grid" | "list";

interface LayoutSwitchProps {
  mode: LayoutMode;
  onChange: (mode: LayoutMode) => void;
}

export default function ListGrid({ mode, onChange }: LayoutSwitchProps) {
  return (
    <div className="inline-flex bg-gray-100 rounded-md border border-gray-200">
      {/* Grid View Option */}
      <button
        type="button"
        onClick={() => onChange("grid")}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-medium rounded-sm transition-all duration-200 ${
          mode === "grid"
            ? "bg-white text-gray-900 shadow-sm"
            : "text-gray-500 hover:text-gray-900"
        }`}
        aria-label="Grid view"
        aria-pressed={mode === "grid"}
      >
        <IconLayoutGrid className="w-4 h-4" />
        <span className="hidden sm:inline">Grid</span>
      </button>

      {/* List View Option */}
      <button
        type="button"
        onClick={() => onChange("list")}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-sm transition-all duration-200 ${
          mode === "list"
            ? "bg-white text-gray-900 shadow-sm"
            : "text-gray-500 hover:text-gray-900"
        }`}
        aria-label="List view"
        aria-pressed={mode === "list"}
      >
        <IconList className="w-4 h-4" />
        <span className="hidden sm:inline">List</span>
      </button>
    </div>
  );
}
