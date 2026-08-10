import { useState } from "react";
import {
  IconPaw,
  IconVaccine,
  IconStethoscope,
  IconPill,
  IconNotes,
  IconCircleCheck,
  IconAlertCircle,
  IconClock,
  IconShieldCheck,
  IconEye,
  IconCalendar,
  IconKey,
  IconCat,
  IconCheck,
  IconMars,
  IconVenus,
  IconRosetteDiscountCheckFilled,
  IconPaperclip,
} from "@tabler/icons-react";

type Tab = "overview" | "vaccinations" | "records";
type RecordType =
  | "diagnosis"
  | "treatment"
  | "medication"
  | "observation"
  | "note";
type VerificationStatus = "verified" | "unverified";

interface SharedPet {
  name: string;
  species: string;
  breed: string;
  dateOfBirth: string;
  gender: string;
  weight: number;
  photoUrl?: string;
  biography?: string;
}

interface SharedHealthRecord {
  id: string;
  recordType: RecordType;
  description: string;
  dateRecorded: string;
  verificationStatus: VerificationStatus;
  enteredBy: string;
  category?: string;
  attachmentUrl?: string;
}

interface SharedVaccination {
  id: string;
  vaccineName: string;
  dateAdministered: string;
  nextDueDate: string;
  verificationStatus: VerificationStatus;
  administeredBy: string;
}

const recordTypeConfig: Record<
  RecordType,
  {
    label: string;
    icon: React.ReactNode;
    color: string;
    dot: string;
  }
> = {
  diagnosis: {
    label: "Diagnosis",
    icon: <IconStethoscope size={15} />,
    color: "text-[#1971C2]",
    dot: "bg-blue-500",
  },
  treatment: {
    label: "Treatment",
    icon: <IconVaccine size={15} />,
    color: "text-[#6741D9]",
    dot: "bg-purple-500",
  },
  medication: {
    label: "Medication",
    icon: <IconPill size={15} />,
    color: "text-[#F08C00]",
    dot: "bg-orange-500",
  },
  observation: {
    label: "Observation",
    icon: <IconNotes size={15} />,
    color: "text-zinc-500",
    dot: "bg-zinc-400",
  },
  note: {
    label: "Note",
    icon: <IconNotes size={15} />,
    color: "text-zinc-500",
    dot: "bg-zinc-400",
  },
};

const getVaccinationStatus = (nextDueDate: string) => {
  const today = new Date();
  const due = new Date(nextDueDate);
  const daysLeft = Math.ceil(
    (due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (daysLeft < 0)
    return {
      label: "Overdue",
      style: "bg-red-50 text-red-700 border-red-200",
      icon: <IconAlertCircle size={13} />,
      daysLabel: `${Math.abs(daysLeft)}d overdue`,
    };

  if (daysLeft <= 7)
    return {
      label: "Due soon",
      style: "bg-yellow-50 text-yellow-700 border-yellow-200",
      icon: <IconClock size={13} />,
      daysLabel: `in ${daysLeft}d`,
    };

  return {
    label: "Up to date",
    style: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: <IconCircleCheck size={13} />,
    daysLabel: `in ${daysLeft}d`,
  };
};

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

const formatShort = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

export const SharedPetRecordPage = () => {
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  const pet: SharedPet = {
    name: "Mikado",
    species: "Cat",
    breed: "British Shorthair",
    dateOfBirth: "2022-05-10",
    gender: "Male",
    weight: 4.2,
    photoUrl: "/src/assets/cat.jpg",
    biography:
      "Mikado is a friendly and curious cat who loves to play and explore.",
  };

  const records: SharedHealthRecord[] = [
    {
      id: "1",
      recordType: "diagnosis",
      description:
        "Mild upper respiratory infection. Prescribed antibiotics for 7 days.",
      dateRecorded: "2025-03-10",
      verificationStatus: "verified",
      enteredBy: "Dr. Maria Santos",
      category: "Illness",
    },
    {
      id: "2",
      recordType: "medication",
      description: "Amoxicillin 50mg — twice daily for 7 days.",
      dateRecorded: "2025-03-10",
      verificationStatus: "verified",
      enteredBy: "Dr. Maria Santos",
    },
    {
      id: "3",
      recordType: "observation",
      description:
        "Noticed sneezing and mild lethargy. No fever detected at home.",
      dateRecorded: "2025-03-08",
      verificationStatus: "unverified",
      enteredBy: "Owner",
      category: "Illness",
    },
  ];

  const vaccinations: SharedVaccination[] = [
    {
      id: "1",
      vaccineName: "Anti-Rabies Vaccine",
      dateAdministered: "2025-01-15",
      nextDueDate: "2026-01-15",
      verificationStatus: "verified",
      administeredBy: "Dr. Maria Santos",
    },
    {
      id: "2",
      vaccineName: "5-in-1 Vaccine (FVRCP)",
      dateAdministered: "2025-01-15",
      nextDueDate: "2025-07-25",
      verificationStatus: "verified",
      administeredBy: "Dr. Maria Santos",
    },
  ];

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: "overview", label: "Overview", icon: <IconPaw size={15} /> },
    {
      key: "records",
      label: "Health Records",
      icon: <IconStethoscope size={15} />,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen text-zinc-900 antialiased bg-off-white">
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

      <div className="flex max-w-full bg-white m-4 shadow-md rounded-md mt-0">
        <div className="mx-auto flex max-w-3xl w-3xl flex-col gap-4 px-3 py-4 sm:gap-5 sm:px-4 sm:py-8">
          <div className="rounded-md border border-neutral-200 bg-white p-4 sm:p-5">
            <div className="flex flex-col gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-4">
                {pet.photoUrl ? (
                  <img
                    src={pet.photoUrl}
                    alt={pet.name}
                    className="h-16 w-25 shrink-0 rounded-md border border-neutral-200 object-cover sm:h-16 sm:w-25"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-zinc-100 text-lg font-bold text-zinc-600 sm:h-20 sm:w-20 sm:text-xl">
                    {pet.name[0]}
                  </div>
                )}
                <div className="flex flex-col justify-center">
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {pet.name}
                  </h1>
                  <p className="mt-0.5 text-xs text-zinc-500 sm:mt-0 sm:text-sm">
                    {pet.breed}
                  </p>
                </div>
              </div>
              <div className="shrink-0">
                <button
                  onClick={() => {
                    /* handle request access logic */
                  }}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-accent px-3.5 py-2 text-xs font-medium text-white transition-all hover:opacity-90 active:scale-95 sm:w-auto sm:text-base"
                >
                  <IconKey size={18} />
                  <span>Request Access</span>
                </button>
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-md border border-neutral-200 bg-white">
            <div className="no-scrollbar flex overflow-x-auto border-b border-neutral-200">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`-mb-px flex flex-1 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition-colors sm:flex-initial sm:gap-2 sm:px-5 sm:py-3 sm:text-base ${
                    activeTab === tab.key
                      ? "border-accent text-accent"
                      : "border-transparent text-zinc-500 hover:text-zinc-800"
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
            <div className="p-3 sm:p-5">
              {activeTab === "overview" && (
                <div className="flex flex-col gap-4 sm:gap-5">
                  <div className="grid grid-cols-1 overflow-hidden rounded-md sm:grid-cols-3 sm:divide-x sm:divide-y-0 divide-neutral-200">
                    <div className="flex flex-col items-center justify-center p-3 text-center sm:p-4">
                      <h2 className="text-base font-bold text-accent sm:text-lg">
                        {formatDate(pet.dateOfBirth)}
                      </h2>
                      <p className="mt-0.5 text-xs text-zinc-500 sm:text-sm">
                        Date of Birth
                      </p>
                    </div>
                    <div className="flex flex-col items-center justify-center p-3 text-center sm:p-4">
                      <h2 className="text-base font-bold text-accent sm:text-lg">
                        {pet.species}
                      </h2>
                      <p className="mt-0.5 text-xs text-zinc-500 sm:text-sm">
                        Species
                      </p>
                    </div>
                    <div className="flex flex-col items-center justify-center p-3 text-center sm:p-4">
                      <h2 className="text-base font-bold text-accent sm:text-lg">
                        {pet.breed}
                      </h2>
                      <p className="mt-0.5 text-xs text-zinc-500 sm:text-sm">
                        Breed
                      </p>
                    </div>
                  </div>
                  <div className="rounded-md border border-zinc-200 bg-white p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <h2 className="text-xl font-bold text-zinc-900">
                        Basic Details
                      </h2>
                    </div>
                    <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="flex items-start gap-3">
                        <div className="bg-off-white mt-0.5 flex h-11 w-11 items-center justify-center rounded-md text-neutral-500 shrink-0">
                          <IconCalendar size={24} />
                        </div>
                        <div className="flex flex-col">
                          <dt className="text-sm text-zinc-400">Birthdate</dt>
                          <dd className="text-zinc-900 font-medium">
                            {"May 2, 2025"}
                          </dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="bg-off-white mt-0.5 flex h-11 w-11 items-center justify-center rounded-md text-neutral-500 shrink-0">
                          <IconPaw size={24} />
                        </div>
                        <div className="flex flex-col">
                          <dt className="text-sm text-zinc-400">Species</dt>
                          <dd className="text-zinc-900 font-medium">
                            {pet.species}
                          </dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="bg-off-white mt-0.5 flex h-11 w-11 items-center justify-center rounded-md text-neutral-500 shrink-0">
                          <IconCat size={24} />
                        </div>
                        <div className="flex flex-col">
                          <dt className="text-sm text-zinc-400">Breed</dt>
                          <dd className="text-zinc-900 font-medium">
                            {pet.breed}
                          </dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="bg-off-white mt-0.5 flex h-11 w-11 items-center justify-center rounded-md text-neutral-500 shrink-0">
                          {pet.gender === "Male" ? (
                            <IconMars size={24} />
                          ) : (
                            <IconVenus size={24} />
                          )}
                        </div>
                        <div className="flex flex-col">
                          <dt className="text-sm text-zinc-400">Sex</dt>
                          <dd className="font-medium text-zinc-900">
                            {pet.gender}
                          </dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="bg-off-white mt-0.5 flex h-11 w-11 items-center justify-center rounded-md text-neutral-500 shrink-0">
                          <IconCheck size={24} />
                        </div>
                        <div className="flex flex-col">
                          <dt className="text-sm text-zinc-400">
                            Neutered / Spayed
                          </dt>
                          <dd className="font-medium text-zinc-900">{"Yes"}</dd>
                        </div>
                      </div>
                    </dl>
                  </div>
                  {pet.biography && (
                    <article className="rounded-md border border-neutral-200 p-3 sm:p-4">
                      <h2 className="mb-1.5 text-lg font-bold sm:mb-2 sm:text-xl">
                        Biography
                      </h2>
                      <p className="text-xs leading-relaxed text-zinc-500 sm:text-sm">
                        {pet.biography}
                      </p>
                    </article>
                  )}
                </div>
              )}
              {activeTab === "records" && (
                <div className="flex flex-col gap-3">
                  {/* <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 sm:text-sm">
                    <IconCircleCheck
                      size={13}
                      className="shrink-0 text-emerald-500"
                    />
                    <span>Verified by licensed vet</span>
                    <span className="hidden sm:inline">•</span>
                    <IconAlertCircle
                      size={13}
                      className="ml-1 shrink-0 text-yellow-500"
                    />
                    <span>Owner-entered / Unverified</span>
                  </div> */}
                  {records.length === 0 ? (
                    <div className="rounded-md border border-neutral-200 p-10 text-center text-zinc-400 text-sm">
                      No health records found. Add the first record for Mikado.
                    </div>
                  ) : (
                    <div className="flex flex-col">
                      {records.map((record, index) => {
                        const config = recordTypeConfig[record.recordType];
                        const isVerified =
                          record.verificationStatus === "verified";
                        const isLast = index === records.length - 1;
                        return (
                          <div
                            key={record.id}
                            className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-3 gap-y-3 sm:flex sm:gap-0"
                          >
                            <div className="relative flex items-center justify-center sm:hidden">
                              {!isLast && (
                                <div className="absolute left-1/2 top-6 -bottom-4 w-px -translate-x-1/2 bg-neutral-200" />
                              )}
                              <div className="relative z-10 mt-0.5 h-3 w-3 shrink-0 rounded-full border-4 border-accent bg-white shadow-md" />
                            </div>
                            <div className="hidden w-24 shrink-0 flex-col items-end pt-5 pr-4 sm:flex">
                              <span className="text-right text-xs font-medium leading-tight text-zinc-500">
                                {formatDate(record.dateRecorded)}
                              </span>
                            </div>
                            <div className="hidden w-5 shrink-0 self-stretch flex-col items-center sm:flex">
                              <div className="mt-5 h-4 w-4 shrink-0 rounded-full border-4 border-accent bg-white shadow-md" />
                              {!isLast && (
                                <div className="mt-1 w-0.5 flex-1 bg-neutral-200" />
                              )}
                            </div>
                            <div className="min-w-0 pb-4 sm:flex-1 sm:pl-4 sm:pb-6">
                              <div className="flex flex-col gap-2 rounded-md border border-neutral-200 p-4 transition-shadow hover:shadow-sm">
                                <div className="flex items-start justify-between gap-2 sm:hidden">
                                  <span className="text-xs font-medium leading-tight text-zinc-500">
                                    {formatDate(record.dateRecorded)}
                                  </span>
                                  {isVerified && (
                                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-sky-600">
                                      <IconRosetteDiscountCheckFilled
                                        size={14}
                                      />
                                      Verified
                                    </span>
                                  )}
                                </div>
                                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className={`${config.color}`}>
                                      {config.icon}
                                    </span>
                                    <h3
                                      className={`text-base font-bold ${config.color}`}
                                    >
                                      {config.label}
                                    </h3>
                                    {record.category && (
                                      <span className="text-xs text-zinc-400">
                                        · {record.category}
                                      </span>
                                    )}
                                  </div>
                                  {isVerified && (
                                    <span className="hidden shrink-0 items-center gap-1 self-start text-sm font-medium text-sky-600 sm:inline-flex sm:self-auto">
                                      <IconRosetteDiscountCheckFilled
                                        size={16}
                                      />
                                      Verified
                                    </span>
                                  )}
                                </div>
                                <p className="leading-relaxed text-zinc-700">
                                  {record.description}
                                </p>
                                {record.attachmentUrl && (
                                  <a
                                    href={record.attachmentUrl}
                                    className="inline-flex items-center gap-1.5 text-xs text-accent hover:underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    <IconPaperclip size={13} />
                                    View attached document
                                  </a>
                                )}
                                <div className="flex flex-col gap-1 border-t border-neutral-100 pt-2 text-sm text-zinc-400 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
                                  <span className="flex flex-wrap items-center gap-1.5">
                                    Created by{" "}
                                    <span className="font-medium text-zinc-600">
                                      {record.enteredBy}
                                    </span>
                                    {isVerified && (
                                      <IconRosetteDiscountCheckFilled
                                        size={14}
                                        className="text-sky-600"
                                      />
                                    )}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          <div className="rounded-md border border-zinc-200 bg-zinc-100 p-3 text-center sm:p-4">
            <div className="flex items-center justify-center gap-1.5 text-xs text-zinc-500 sm:gap-2 sm:text-sm">
              <IconCalendar size={14} className="shrink-0" />
              <span>
                Shared on{" "}
                <span className="font-medium text-zinc-700">
                  {new Date().toLocaleDateString("en-PH", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </span>
            </div>
            <p className="text-[10px] leading-normal text-zinc-400 sm:text-xs">
              This link is temporary and will expire automatically. Powered by{" "}
              <span className="font-semibold text-accent">PawketDoc</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
