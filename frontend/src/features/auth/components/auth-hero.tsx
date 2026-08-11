import cover from "../../../assets/cover.png";

/**
 * The hero section for the authentication layout.
 * @returns The hero section component.
 */
export const AuthHero = () => {
  return (
    <aside
      className="sticky hidden md:flex md:w-3/10 flex-col justify-end bg-cover bg-center overflow-hidden p-8 text-white max-h-screen top-0"
      style={{ backgroundImage: `url(${cover})` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 rounded-2xl bg-black/0 p-3 backdrop-blur-xs">
        <p className="mb-3 text-3xl font-bold tracking-tight">
          Better care starts with better records.
        </p>

        <p className="max-w-md text-zinc-300">
          Secure digital health records you can access and share whenever your
          pet needs care.
        </p>
      </div>
    </aside>
  );
};
