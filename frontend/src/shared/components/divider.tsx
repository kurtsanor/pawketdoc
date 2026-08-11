/**
 * A divider component that displays a horizontal line with the text "OR" in the center.
 * @returns The divider component.
 */
export const Divider = () => {
  return (
    <div className="relative my-5">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-neutral-200" />
      </div>
      <div className="relative flex justify-center text-sm">
        <span className="bg-white px-2 text-zinc-500">OR</span>
      </div>
    </div>
  );
};
