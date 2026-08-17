import cover from "@/assets/test.png"; // Make sure your import path matches your project structure

export const AuthHero = () => {
  return (
    <aside
      className="border-r border-neutral-200 sticky top-0 hidden h-screen max-h-screen flex-col justify-end overflow-hidden p-8 text-white md:flex md:w-4/10 bg-contain bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${cover})` }}
    >
      {/* Content overlay */}
      {/* <div className="relative z-10 rounded-2xl bg-black/40 p-6 backdrop-blur-xs">
        <p className="mb-3 text-3xl font-bold tracking tight">
          Better care starts with better records
        </p>
        <p className="max-w-md text-zinc-300">
          Secure digital health records you can access and share whenever your
          pet needs care.
        </p>
      </div> */}
    </aside>
  );
};
