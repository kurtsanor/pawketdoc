export const PetOverviewPage = () => {
  return (
    <div className="flex flex-col w-full max-w-5xl p-4 gap-5">
      <div className="flex flex-col gap-8 rounded-md border border-neutral-200 p-4">
        {/* Header */}
        <header className="flex items-center justify-between">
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

          <button className="bg-accent hover:bg-accent-hover text-white py-2 px-4 rounded-md font-medium transition-colors">
            Share Record
          </button>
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
      <article className="border border-neutral-200 p-4 rounded-md flex-1">
        <h2 className="text-xl font-bold">Description</h2>
        <p className="text-zinc-500">
          Mikado is a friendly and curious cat who loves to play and explore.
        </p>
      </article>
    </div>
  );
};
