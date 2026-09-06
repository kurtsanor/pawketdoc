interface DetailRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

/**
 * A reusable component that displays a row of details with an icon, label, and value.
 * @param param0 the props for the DetailRow component, including an icon, label, and value.
 * @returns The rendered DetailRow component.
 */
export const DetailRow = ({ icon, label, value }: DetailRowProps) => {
  return (
    <div className="grid grid-cols-[130px_1fr] items-center gap-3">
      <div className="flex min-w-0 items-center gap-2 text-zinc-600">
        <span className="shrink-0">{icon}</span>

        <span className="truncate text-sm">{label}</span>
      </div>

      <p className="truncate text-right text-sm font-semibold text-zinc-900">
        {value}
      </p>
    </div>
  );
};
