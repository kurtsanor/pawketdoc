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
    bg: string;
  }
> = {
  diagnosis: {
    label: "Diagnosis",
    icon: <IconStethoscope size={14} />,
    color: "text-blue-700",
    bg: "bg-blue-50 border-blue-200",
  },
  treatment: {
    label: "Treatment",
    icon: <IconVaccine size={14} />,
    color: "text-purple-700",
    bg: "bg-purple-50 border-purple-200",
  },
  medication: {
    label: "Medication",
    icon: <IconPill size={14} />,
    color: "text-orange-700",
    bg: "bg-orange-50 border-orange-200",
  },
  observation: {
    label: "Observation",
    icon: <IconNotes size={14} />,
    color: "text-zinc-700",
    bg: "bg-zinc-50 border-zinc-200",
  },
  note: {
    label: "Note",
    icon: <IconNotes size={14} />,
    color: "text-zinc-700",
    bg: "bg-zinc-50 border-zinc-200",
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
      {/* Top Banner */}
      <div className="bg-accent text-white px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium leading-tight">
          <IconShieldCheck size={16} className="shrink-0" />
          <span>
            Shared pet health record from{" "}
            <span className="font-semibold">PawketDoc</span> — read-only view
          </span>
        </div>
        <div className="flex items-center gap-1 text-[10px] sm:text-xs bg-white/20 px-2 sm:px-3 py-1 rounded-full font-medium shrink-0">
          <IconEye size={13} />
          <span>Read only</span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-3 sm:px-4 py-4 sm:py-8 flex flex-col gap-4 sm:gap-5">
        {/* Pet Header Card */}
        <div className="bg-white border border-neutral-200 rounded-md p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row justify-between text-center sm:text-left gap-4">
            {/* Left Column: Avatar & Information */}
            <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-3 sm:gap-4">
              {pet.photoUrl ? (
                <img
                  src={pet.photoUrl}
                  alt={pet.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border border-neutral-200 shrink-0"
                />
              ) : (
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-lg sm:text-xl font-bold text-zinc-600 shrink-0">
                  {pet.name[0]}
                </div>
              )}
              <div className="flex flex-col justify-center">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                    {pet.name}
                  </h1>
                </div>
                <p className="text-zinc-500 text-xs sm:text-sm mt-0.5 sm:mt-0">
                  {pet.breed}
                </p>
              </div>
            </div>

            {/* Right Column: Request Access Button */}
            <div className="shrink-0 ">
              <button
                onClick={() => {
                  /* handle request access logic */
                }}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs sm:text-base font-medium text-white bg-accent hover:opacity-90 active:scale-95 rounded-md transition-all shrink-0 w-full sm:w-auto"
              >
                <IconKey size={18} />
                <span>Request Access</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tabs Container */}
        <div className="bg-white border border-neutral-200 rounded-md overflow-hidden">
          {/* Tab Bar */}
          <div className="flex border-b border-neutral-200 overflow-x-auto no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-base font-medium transition-colors border-b-2 -mb-px flex-1 sm:flex-initial whitespace-nowrap shrink-0 ${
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

          {/* Tab Content */}
          <div className="p-3 sm:p-5">
            {/* ── OVERVIEW TAB ── */}
            {activeTab === "overview" && (
              <div className="flex flex-col gap-4 sm:gap-5">
                {/* Metric Section Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-3 border-neutral-200 rounded-md overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-neutral-200">
                  <div className="flex flex-col items-center justify-center p-3 sm:p-4 text-center">
                    <h2 className="text-base sm:text-lg font-bold text-accent">
                      {formatDate(pet.dateOfBirth)}
                    </h2>
                    <p className="text-zinc-500 text-xs sm:text-sm mt-0.5">
                      Date of Birth
                    </p>
                  </div>
                  <div className="flex flex-col items-center justify-center p-3 sm:p-4 text-center">
                    <h2 className="text-base sm:text-lg font-bold text-accent">
                      {pet.species}
                    </h2>
                    <p className="text-zinc-500 text-xs sm:text-sm mt-0.5">
                      Species
                    </p>
                  </div>
                  <div className="flex flex-col items-center justify-center p-3 sm:p-4 text-center">
                    <h2 className="text-base sm:text-lg font-bold text-accent">
                      {pet.breed}
                    </h2>
                    <p className="text-zinc-500 text-xs sm:text-sm mt-0.5">
                      Breed
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  <div className="bg-zinc-50 border border-zinc-200 rounded-md p-2.5 sm:p-3">
                    <p className="text-[10px] sm:text-xs text-zinc-400 uppercase tracking-wide mb-0.5 sm:mb-1 font-medium">
                      Gender
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-zinc-800">
                      {pet.gender}
                    </p>
                  </div>
                  <div className="bg-zinc-50 border border-zinc-200 rounded-md p-2.5 sm:p-3">
                    <p className="text-[10px] sm:text-xs text-zinc-400 uppercase tracking-wide mb-0.5 sm:mb-1 font-medium">
                      Weight
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-zinc-800">
                      {pet.weight} kg
                    </p>
                  </div>
                </div>

                {pet.biography && (
                  <article className="border border-neutral-200 p-3 sm:p-4 rounded-md">
                    <h2 className="text-lg sm:text-xl font-bold mb-1.5 sm:mb-2">
                      Biography
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
                      {pet.biography}
                    </p>
                  </article>
                )}
              </div>
            )}

            {/* ── VACCINATIONS TAB ── */}
            {activeTab === "vaccinations" && (
              <div className="flex flex-col gap-3">
                <div className="flex items-center flex-wrap gap-1.5 text-[11px] sm:text-sm text-zinc-400 mb-1">
                  <div className="flex items-center gap-1">
                    <IconCircleCheck
                      size={13}
                      className="text-emerald-500 shrink-0"
                    />
                    <span>Verified by licensed vet</span>
                  </div>
                  <span className="hidden sm:inline">•</span>
                  <div className="flex items-center gap-1">
                    <IconAlertCircle
                      size={13}
                      className="text-yellow-500 shrink-0"
                    />
                    <span>Owner-entered / Unverified</span>
                  </div>
                </div>

                {vaccinations.map((v) => {
                  const status = getVaccinationStatus(v.nextDueDate);
                  const isVerified = v.verificationStatus === "verified";
                  return (
                    <div
                      key={v.id}
                      className="border border-neutral-200 rounded-md p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4"
                    >
                      <div className="flex flex-col gap-1 w-full sm:w-auto">
                        <div className="flex items-start justify-between sm:justify-start gap-2">
                          <p className="font-semibold text-xs sm:text-base text-zinc-800">
                            {v.vaccineName}
                          </p>
                          <span
                            className={`inline-flex sm:hidden items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full border shrink-0 ${status.style}`}
                          >
                            {status.icon}
                            {status.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-zinc-500 flex-wrap">
                          <span>
                            Given:{" "}
                            <span className="text-zinc-700 font-medium">
                              {formatShort(v.dateAdministered)}
                            </span>
                          </span>
                          <span>•</span>
                          <span>
                            Next due:{" "}
                            <span className="text-zinc-700 font-medium">
                              {formatShort(v.nextDueDate)}
                            </span>
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-zinc-400 pt-0.5 sm:pt-1">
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
                        className={`hidden sm:inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border shrink-0 ${status.style}`}
                      >
                        {status.icon}
                        {status.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* ── HEALTH RECORDS TAB ── */}
            {activeTab === "records" && (
              <div className="flex flex-col gap-3">
                <div className="flex items-center flex-wrap gap-1.5 text-[11px] sm:text-sm text-zinc-400 mb-1">
                  <div className="flex items-center gap-1">
                    <IconCircleCheck
                      size={13}
                      className="text-emerald-500 shrink-0"
                    />
                    <span>Verified by licensed vet</span>
                  </div>
                  <span className="hidden sm:inline">•</span>
                  <div className="flex items-center gap-1">
                    <IconAlertCircle
                      size={13}
                      className="text-yellow-500 shrink-0"
                    />
                    <span>Owner-entered / Unverified</span>
                  </div>
                </div>

                {/* Timeline */}
                <div className="flex flex-col">
                  {records.map((record, index) => {
                    const config = recordTypeConfig[record.recordType];
                    const isVerified = record.verificationStatus === "verified";
                    const isLast = index === records.length - 1;

                    return (
                      <div
                        key={record.id}
                        className="flex flex-col sm:flex-row gap-2 sm:gap-0"
                      >
                        {/* Timeline Date */}
                        <div className="hidden sm:flex w-24 shrink-0 flex-col items-end pt-3.5 pr-4">
                          <span className="text-xs font-medium text-zinc-500 text-right leading-tight">
                            {formatShort(record.dateRecorded)}
                          </span>
                        </div>

                        {/* Timeline Dot & Vertical Bar */}
                        <div className="hidden sm:flex flex-col items-center shrink-0">
                          <div className="w-4 h-4 rounded-full bg-accent border-2 border-white shadow-md shrink-0 mt-3 z-10" />
                          {!isLast && (
                            <div className="w-0.5 flex-1 bg-neutral-200 mt-1" />
                          )}
                        </div>

                        {/* Record Content Box */}
                        <div className="flex-1 sm:pl-4 pb-4 sm:pb-6">
                          <div className="border border-neutral-200 rounded-md p-3 sm:p-4 flex flex-col gap-2.5 sm:gap-3 hover:shadow-sm transition-shadow">
                            {/* Mobile Top Row: Date & Status */}
                            <div className="flex sm:hidden items-center justify-between text-xs text-zinc-500 pb-1 border-b border-neutral-100">
                              <span className="font-semibold text-zinc-700">
                                {formatShort(record.dateRecorded)}
                              </span>
                              <span
                                className={`inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full border shrink-0 ${
                                  isVerified
                                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                    : "bg-yellow-50 text-yellow-700 border-yellow-200"
                                }`}
                              >
                                {isVerified ? (
                                  <IconCircleCheck size={11} />
                                ) : (
                                  <IconAlertCircle size={11} />
                                )}
                                {isVerified ? "Verified" : "Unverified"}
                              </span>
                            </div>

                            <div className="flex items-start justify-between gap-2 flex-wrap">
                              <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                                <span
                                  className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-sm font-medium border ${config.bg} ${config.color}`}
                                >
                                  {config.icon}
                                  {config.label}
                                </span>
                                {record.category && (
                                  <span className="text-xs sm:text-sm text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-full border border-zinc-200">
                                    {record.category}
                                  </span>
                                )}
                              </div>

                              {/* Desktop Verification Badge */}
                              <span
                                className={`hidden sm:inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border shrink-0 ${
                                  isVerified
                                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                    : "bg-yellow-50 text-yellow-700 border-yellow-200"
                                }`}
                              >
                                {isVerified ? (
                                  <IconCircleCheck size={13} />
                                ) : (
                                  <IconAlertCircle size={13} />
                                )}
                                {isVerified ? "Verified" : "Unverified"}
                              </span>
                            </div>

                            <p className="text-xs sm:text-base leading-relaxed text-zinc-800">
                              {record.description}
                            </p>

                            <div className="flex items-center justify-between text-xs sm:text-sm text-zinc-400 pt-1.5 sm:pt-2 border-t border-neutral-100">
                              <span>
                                Entered by{" "}
                                <span className="font-medium text-zinc-600">
                                  {record.enteredBy}
                                </span>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-zinc-100 border border-zinc-200 rounded-md p-3 sm:p-4 text-center flex flex-col gap-1">
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-zinc-500">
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
          <p className="text-[10px] sm:text-xs text-zinc-400 leading-normal">
            This link is temporary and will expire automatically. Powered by{" "}
            <span className="font-semibold text-accent">PawketDoc</span>.
          </p>
        </div>
      </div>
    </div>
  );
};
