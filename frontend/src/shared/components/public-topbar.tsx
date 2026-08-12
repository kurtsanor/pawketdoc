import { IconEye } from "@tabler/icons-react";

/**
 * The PublicTopbar component renders the top navigation bar for the public pet record view.
 * @returns the rendered PublicTopbar component.
 */
export const PublicTopbar = () => {
  return (
    <div className="px-3 py-2.5 text-white sm:px-6 sm:py-4">
      <div className="flex items-center justify-between gap-2">
        <div className="-ml-2">
          <img src="/pawlogo.png" alt="Logo" className="h-10 w-45" />
        </div>
        <div className="flex items-center text-black gap-1 rounded-full bg-white/20 px-2 py-1 text-base font-medium sm:px-3 sm:text-sm">
          <IconEye size={18} />
          <span>Read only</span>
        </div>
      </div>
    </div>
  );
};
