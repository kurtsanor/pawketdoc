import { IconEdit, IconShare } from "@tabler/icons-react";

export const PetOverviewPage = () => {
  return (
    <div className="flex flex-col w-full max-w-5xl p-4 gap-5">
      <div className="flex flex-col gap-8 rounded-md border border-neutral-200 p-4">
        {/* Header */}
        <header className="flex items-start justify-between">
          <div className="flex gap-4">
            <img
              src="/src/assets/cat.jpg"
              alt="Pet"
              className="w-20 h-20 object-cover rounded-full"
            />
            <div className="flex flex-col justify-center">
              <h1 className="text-3xl font-bold">Mikado</h1>
              <p className="text-zinc-500">British Shorthair</p>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="bg-white border border-neutral-300 text-zinc-700 inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium hover:bg-zinc-50 transition-colors">
              <IconEdit size={20} />
              Edit
            </button>
            <button className="bg-accent hover:bg-accent-hover inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium text-white transition-colors">
              <IconShare size={20} />
              <span>Share Record</span>
            </button>
          </div>
        </header>
        <section className="grid grid-cols-3">
          <div className="flex flex-col items-center justify-center p-4 border-r border-neutral-200">
            <h2 className="text-lg font-bold text-accent">October 9, 2026</h2>
            <p className="text-zinc-500">Birthdate</p>
          </div>
          <div className="flex flex-col items-center justify-center p-4 border-r border-neutral-200">
            <h2 className="text-lg font-bold text-accent">Cat</h2>
            <p className="text-zinc-500">Species</p>
          </div>
          <div className="flex flex-col items-center justify-center p-4">
            <h2 className="text-lg font-bold text-accent">British Shorthair</h2>
            <p className="text-zinc-500">Breed</p>
          </div>
        </section>
      </div>
      <article className="border border-neutral-200 p-4 rounded-md">
        <h2 className="text-xl font-bold mb-2">Biography</h2>
        <p className="text-zinc-500">
          Mikado is a friendly and curious cat who loves to play and explore.
        </p>
      </article>
    </div>
  );
};
