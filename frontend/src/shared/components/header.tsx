interface HeaderProps {
  title?: string;
  subtitle?: string;
}

/**
 * Component that renders a header with a title and subtitle.
 * @param param0 The props for the header.
 * @returns The header component.
 */
export const Header = ({ title, subtitle }: HeaderProps) => {
  return (
    <div className="text-start">
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="text-xl text-zinc-500 tracking-tight">{subtitle}</p>
    </div>
  );
};
