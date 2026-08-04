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
      key: "vaccinations",
      label: "Vaccinations",
      icon: <IconVaccine size={15} />,
    },
    {
      key: "records",
      label: "Health Records",
      icon: <IconStethoscope size={15} />,
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 antialiased">
      <div className="bg-accent px-3 py-2.5 text-white sm:px-6 sm:py-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-medium leading-tight sm:gap-2 sm:text-sm">
            <IconShieldCheck size={16} className="shrink-0" />
            <span>
              Shared pet health record from{" "}
              <span className="font-semibold">PawketDoc</span> — read-only view
            </span>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-white/20 px-2 py-1 text-[10px] font-medium sm:px-3 sm:text-xs">
            <IconEye size={13} />
            <span>Read only</span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-3xl flex-col gap-4 px-3 py-4 sm:gap-5 sm:px-4 sm:py-8">
        <div className="rounded-md border border-neutral-200 bg-white p-4 sm:p-5">
          <div className="flex flex-col gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-4">
              {pet.photoUrl ? (
                <img
                  src={pet.photoUrl}
                  alt={pet.name}
                  className="h-16 w-16 shrink-0 rounded-full border border-neutral-200 object-cover sm:h-20 sm:w-20"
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
                <div className="grid grid-cols-1 divide-y divide-neutral-200 overflow-hidden rounded-md border border-neutral-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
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

                  <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-zinc-700">
                        <IconCalendar size={22} />
                      </div>
                      <div className="flex flex-col gap-0.5 pt-0.5">
                        <dt className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                          Birthdate
                        </dt>
                        <dd className="text-sm font-medium text-zinc-900">
                          {"October 15, 2022"}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-zinc-700">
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
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-zinc-700">
                        <IconCat size={22} />
                      </div>
                      <div className="flex flex-col gap-0.5 pt-0.5">
                        <dt className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                          Breed
                        </dt>
                        <dd className="text-sm font-medium text-zinc-900">
                          {pet.breed}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-zinc-700">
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
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-zinc-700">
                        <IconCheck size={22} />
                      </div>
                      <div className="flex flex-col gap-0.5 pt-0.5">
                        <dt className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                          Neutered / Spayed
                        </dt>
                        <dd className="text-sm font-medium text-zinc-900">
                          {"Yes"}
                        </dd>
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

            {activeTab === "vaccinations" && (
              <div className="flex flex-col gap-3">
                {/* <div className="mb-1 flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-400 sm:text-sm">
                  <div className="flex items-center gap-1">
                    <IconCircleCheck
                      size={13}
                      className="shrink-0 text-emerald-500"
                    />
                    <span>Verified by licensed vet</span>
                  </div>
                  <span className="hidden sm:inline">•</span>
                  <div className="flex items-center gap-1">
                    <IconAlertCircle
                      size={13}
                      className="shrink-0 text-yellow-500"
                    />
                    <span>Owner-entered / Unverified</span>
                  </div>
                </div> */}

                {vaccinations.map((v) => {
                  const status = getVaccinationStatus(v.nextDueDate);
                  const isVerified = v.verificationStatus === "verified";

                  return (
                    <div
                      key={v.id}
                      className="flex flex-col gap-3 rounded-md border border-neutral-200 p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-4"
                    >
                      <div className="flex w-full flex-col gap-1 sm:w-auto">
                        <div className="flex items-start justify-between gap-2 sm:justify-start">
                          <p className="text-xs font-semibold text-zinc-800 sm:text-base">
                            {v.vaccineName}
                          </p>
                          <span
                            className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium sm:hidden ${status.style}`}
                          >
                            {status.icon}
                            {status.label}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 sm:gap-3 sm:text-sm">
                          <span>
                            Given:{" "}
                            <span className="font-medium text-zinc-700">
                              {formatShort(v.dateAdministered)}
                            </span>
                          </span>
                          <span>•</span>
                          <span>
                            Next due:{" "}
                            <span className="font-medium text-zinc-700">
                              {formatShort(v.nextDueDate)}
                            </span>
                          </span>
                        </div>

                        <p className="pt-0.5 text-xs text-zinc-400 sm:pt-1 sm:text-sm">
                          By{" "}
                          <span className="font-medium text-zinc-600">
                            {v.administeredBy}
                          </span>
                          {" — "}
                          <span
                            className={`font-medium ${
                              isVerified
                                ? "text-emerald-600"
                                : "text-yellow-600"
                            }`}
                          >
                            {isVerified ? "Verified" : "Unverified"}
                          </span>
                        </p>
                      </div>

                      <span
                        className={`hidden shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium sm:inline-flex ${status.style}`}
                      >
                        {status.icon}
                        {status.label}
                      </span>
                    </div>
                  );
                })}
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
                        <div key={record.id} className="flex gap-0">
                          <div className="w-24 shrink-0 flex flex-col items-end pt-3.5 pr-4">
                            <span className="text-xs font-medium text-zinc-500 text-right leading-tight">
                              {formatDate(record.dateRecorded)}
                            </span>
                          </div>

                          <div className="flex flex-col items-center shrink-0">
                            <div
                              className={`w-4 h-4 rounded-full border-4 border-accent shadow-md shrink-0 mt-3 z-10 bg-white`}
                            />
                            {!isLast && (
                              <div className="w-0.5 flex-1 bg-neutral-200 mt-1" />
                            )}
                          </div>

                          <div className="flex-1 pl-4 pb-6">
                            <div className="border border-neutral-200 rounded-md p-4 flex flex-col gap-2 hover:shadow-sm transition-shadow">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <span className={`${config.color}`}>
                                    {config.icon}
                                  </span>
                                  <h3
                                    className={`font-bold text-base ${config.color}`}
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
                                  <span className="inline-flex items-center gap-1 text-sm font-medium text-sky-600 shrink-0">
                                    <IconRosetteDiscountCheckFilled size={16} />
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

                              <div className="flex items-center justify-between text-sm text-zinc-400 pt-2 border-t border-neutral-100">
                                <span className="flex items-center gap-1.5">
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
  );
};
