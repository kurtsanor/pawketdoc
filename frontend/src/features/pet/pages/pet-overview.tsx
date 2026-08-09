import { useState, useRef, useEffect } from "react";
import {
  IconEdit,
  IconShare,
  IconChevronDown,
  IconLink,
  IconStethoscope,
  IconPaw,
  IconCalendar,
  IconCat,
  IconCheck,
  IconMars,
  IconVenus,
} from "@tabler/icons-react";
import QuickShareModal from "../../sharing/components/modals/quick-share-modal";
import GrantAccessModal from "../../sharing/components/modals/grant-access-modal";

export const PetOverviewPage = () => {
  const [isShareDropdownOpen, setIsShareDropdownOpen] = useState(false);
  const [isQuickShareOpen, setIsQuickShareOpen] = useState(false);
  const [isGrantVetOpen, setIsGrantVetOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsShareDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Mock pet details — replace with actual data from backend
  const pet = {
    name: "Mikado",
    breed: "British Shorthair",
    birthdate: "October 9, 2022",
    species: "Cat",
    gender: "Male",
    isNeutered: true,
    weight: "4.2 kg",
    bloodType: "DEA 1.1+",
    color: "Golden tabby",
    cityMunicipality: "Makati City, Metro Manila",
    biography:
      "Mikado is a friendly and curious cat who loves to play and explore.",
  };

  return (
    <div className="flex flex-col w-full max-w-5xl p-8 gap-5">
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
              <h1 className="text-3xl font-bold">{pet.name}</h1>
              <p className="text-zinc-500">{pet.breed}</p>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="bg-white border border-neutral-300 text-zinc-700 inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium hover:bg-zinc-50 transition-colors">
              <IconEdit size={20} />
              Edit
            </button>

            {/* Share Record Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsShareDropdownOpen((prev) => !prev)}
                className="bg-accent hover:bg-accent-hover inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium text-white transition-colors"
                aria-expanded={isShareDropdownOpen}
              >
                <IconShare size={20} />
                <span>Share Record</span>
                <IconChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${
                    isShareDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isShareDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-md bg-white border border-neutral-200 shadow-lg py-1 z-20">
                  <button
                    onClick={() => {
                      setIsShareDropdownOpen(false);
                      setIsQuickShareOpen(true);
                    }}
                    className="w-full text-left px-3.5 py-2.5 text-zinc-700 hover:bg-zinc-100 flex items-start gap-2.5 transition-colors"
                  >
                    <IconLink
                      size={18}
                      className="mt-0.5 text-zinc-500 shrink-0"
                    />
                    <div>
                      <div className="font-medium text-zinc-900">
                        Quick share
                      </div>
                      <div className="text-xs text-zinc-500">
                        Generate a read-only link or QR code
                      </div>
                    </div>
                  </button>

                  <div className="my-1 border-t border-neutral-100" />

                  <button
                    onClick={() => {
                      setIsShareDropdownOpen(false);
                      setIsGrantVetOpen(true);
                    }}
                    className="w-full text-left px-3.5 py-2.5 text-zinc-700 hover:bg-zinc-100 flex items-start gap-2.5 transition-colors"
                  >
                    <IconStethoscope
                      size={18}
                      className="mt-0.5 text-zinc-500 shrink-0"
                    />
                    <div>
                      <div className="font-medium text-zinc-900">
                        Grant vet access
                      </div>
                      <div className="text-xs text-zinc-500">
                        Allow clinical record updates
                      </div>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Top Stats — Birthdate, Species, Breed */}
        <section className="grid grid-cols-3">
          <div className="flex flex-col items-center justify-center p-4 border-r border-neutral-200">
            <h2 className="text-lg font-bold text-accent">{pet.birthdate}</h2>
            <p className="text-zinc-500">Birthdate</p>
          </div>
          <div className="flex flex-col items-center justify-center p-4 border-r border-neutral-200">
            <h2 className="text-lg font-bold text-accent">{pet.species}</h2>
            <p className="text-zinc-500">Species</p>
          </div>
          <div className="flex flex-col items-center justify-center p-4">
            <h2 className="text-lg font-bold text-accent">{pet.breed}</h2>
            <p className="text-zinc-500">Breed</p>
          </div>
        </section>
      </div>

      {/* Basic Details Section */}
      <div className="rounded-md border border-zinc-200 bg-white p-4">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-zinc-900">Basic Details</h2>
        </div>

        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-md text-zinc-700 shrink-0">
              <IconCalendar size={22} />
            </div>
            <div className="flex flex-col gap-0.5 pt-0.5">
              <dt className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                Birthdate
              </dt>
              <dd className="text-sm font-medium text-zinc-900">
                {pet.birthdate}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-md text-zinc-700 shrink-0">
              <IconPaw size={22} />
            </div>
            <div className="flex flex-col gap-0.5 pt-0.5">
              <dt className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                Species
              </dt>
              <dd className="text-sm font-medium text-zinc-900">
                {pet.species}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-md text-zinc-700 shrink-0">
              <IconCat size={22} />
            </div>
            <div className="flex flex-col gap-0.5 pt-0.5">
              <dt className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                Breed
              </dt>
              <dd className="text-sm font-medium text-zinc-900">{pet.breed}</dd>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-md text-zinc-700 shrink-0">
              {pet.gender === "Male" ? (
                <IconMars size={22} />
              ) : (
                <IconVenus size={22} />
              )}
            </div>
            <div className="flex flex-col gap-0.5 pt-0.5">
              <dt className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                Sex
              </dt>
              <dd className="text-sm font-medium text-zinc-900">
                {pet.gender}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-md text-zinc-700 shrink-0">
              <IconCheck size={22} />
            </div>
            <div className="flex flex-col gap-0.5 pt-0.5">
              <dt className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                Neutered / Spayed
              </dt>
              <dd className="text-sm font-medium text-zinc-900">
                {pet.isNeutered ? "Yes" : "No"}
              </dd>
            </div>
          </div>
        </dl>
      </div>

      {/* Biography */}
      <article className="border border-neutral-200 p-4 rounded-md">
        <h2 className="text-xl font-bold mb-2">Biography</h2>
        <p className="text-zinc-500">{pet.biography}</p>
      </article>

      {/* Modals */}
      {isQuickShareOpen && (
        <QuickShareModal
          isOpen={isQuickShareOpen}
          onClose={() => setIsQuickShareOpen(false)}
        />
      )}
      {isGrantVetOpen && (
        <GrantAccessModal
          isOpen={isGrantVetOpen}
          onClose={() => setIsGrantVetOpen(false)}
        />
      )}
    </div>
  );
};
