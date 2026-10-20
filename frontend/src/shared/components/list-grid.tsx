import { IconLayoutGrid, IconList } from "@tabler/icons-react";

export type LayoutMode = "grid" | "list";

interface LayoutSwitchProps {
  mode: LayoutMode;
  onChange: (mode: LayoutMode) => void;
}

/**
 * A layout switch component that allows users to toggle between grid and list views.
 * @param param0 the props for the ListGrid component, including the current mode and onChange callback function.
 * @returns the rendered ListGrid component.
 */
export default function ListGrid({ mode, onChange }: LayoutSwitchProps) {
  return (
    <div className="inline-flex h-10 rounded-md border border-none border-gray-200 bg-gray-100 p-1">
      {/* Grid View Option */}
      <button
        type="button"
        onClick={() => onChange("grid")}
        className={`inline-flex h-full items-center gap-1.5 px-2 hover:cursor-pointer font-medium rounded-sm transition-all duration-200 ${
          mode === "grid"
            ? "bg-white text-gray-900 shadow-sm"
            : "text-gray-500 hover:text-gray-900"
        }`}
        aria-label="Grid view"
        aria-pressed={mode === "grid"}
      >
        <IconLayoutGrid className="w-4 h-4" />
        <span className="hidden md:inline">Grid</span>
      </button>

      {/* List View Option */}
      <button
        type="button"
        onClick={() => onChange("list")}
        className={`inline-flex h-full items-center gap-1.5 px-2 hover:cursor-pointer text-sm font-medium rounded-sm transition-all duration-200 ${
          mode === "list"
            ? "bg-white text-gray-900 shadow-sm"
            : "text-gray-500 hover:text-gray-900"
        }`}
        aria-label="List view"
        aria-pressed={mode === "list"}
      >
        <IconList className="w-4 h-4" />
        <span className="hidden md:inline">List</span>
      </button>
    </div>
  );
}
