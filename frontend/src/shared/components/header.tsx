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
    <div>
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-lg text-zinc-600">{subtitle}</p>
    </div>
  );
};
