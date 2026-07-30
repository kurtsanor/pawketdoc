import { useState } from "react";
import {
  IconUser,
  IconNotes,
  IconVaccine,
  IconFileText,
  IconQrcode,
  IconEdit,
  IconCopy,
  IconCheck,
  IconChevronRight,
  IconHomeFilled,
} from "@tabler/icons-react";

// Mock Pet Data
const petData = {
  id: "bella-123",
  name: "Bella",
  species: "Dog",
  breed: "Golden Retriever",
  age: "3 years old",
  weight: "28.5 kg",
  microchip: "985141002391029",
  status: "Healthy",
  avatarUrl:
    "https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&auto=format&fit=crop&q=80",
};

export const UserProfilePage = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [copied, setCopied] = useState(false);

  const tabs = [
    { id: "overview", label: "Overview", icon: IconUser },
    { id: "records", label: "Health Records", icon: IconNotes },
    { id: "vaccinations", label: "Vaccinations", icon: IconVaccine },
    { id: "documents", label: "Documents", icon: IconFileText },
    { id: "share", label: "Share Record", icon: IconQrcode },
  ];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(
      `https://app.pethealth.com/share/${petData.id}`,
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      {/* Pet Hero Profile & Sub-Navigation Header */}
      <div className="rounded-md border border-gray-300 bg-white shadow-xs">
        {/* Profile Summary Header */}
        <div className="p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <img
                src={petData.avatarUrl}
                alt={petData.name}
                className="h-20 w-20 rounded-full border border-gray-300 object-cover"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold text-gray-900">
                    {petData.name}
                  </h1>
                  <span className="rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                    {petData.status}
                  </span>
                </div>
                <p className="mt-0.5 text-sm opacity-80">
                  {petData.species} • {petData.breed} • {petData.age}
                </p>
              </div>
            </div>

            <button className="inline-flex items-center justify-center gap-1.5 rounded-md border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-hidden">
              <IconEdit className="h-4 w-4 text-gray-500" />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>

        {/* Per-Pet Sub-Navigation Tabs */}
        <div className="border-t border-gray-300 px-6">
          <nav
            aria-label="Pet Sub Navigation"
            className="-mb-px flex gap-2 sm:gap-6 overflow-x-auto"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex shrink-0 items-center gap-2 border-b-2 py-3 px-1 text-sm font-medium transition-colors ${
                    isActive
                      ? "border-accent text-accent font-semibold"
                      : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${
                      isActive ? "text-accent" : "text-gray-400"
                    }`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Tab Panel Views */}
      <div className="mt-6">
        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-md border border-gray-300 bg-white p-5">
              <h2 className="text-base font-semibold text-gray-900">
                General Information
              </h2>
              <dl className="mt-4 divide-y divide-gray-300 text-sm">
                <div className="flex justify-between py-2.5">
                  <dt className="text-gray-500">Microchip Number</dt>
                  <dd className="font-medium text-gray-900">
                    {petData.microchip}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-gray-500">Current Weight</dt>
                  <dd className="font-medium text-gray-900">
                    {petData.weight}
                  </dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-gray-500">Gender</dt>
                  <dd className="font-medium text-gray-900">Female (Spayed)</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-md border border-gray-300 bg-white p-5">
              <h2 className="text-base font-semibold text-gray-900">
                Primary Vet Care
              </h2>
              <div className="mt-4 text-sm">
                <p className="font-semibold text-gray-900">
                  City Veterinary Hospital
                </p>
                <p className="text-gray-500">Dr. Sarah Jenkins, DVM</p>
                <p className="mt-2 text-gray-500">+1 (555) 019-2834</p>
              </div>
            </div>
          </div>
        )}

        {/* HEALTH RECORDS TAB */}
        {activeTab === "records" && (
          <div className="rounded-md border border-gray-300 bg-white p-6">
            <div className="flex items-center justify-between pb-4 border-b border-gray-300">
              <h2 className="text-lg font-semibold text-gray-900">
                Health Records ({petData.name})
              </h2>
              <button className="rounded-md bg-accent px-3.5 py-2 text-sm font-medium text-white hover:opacity-90">
                + Add Record
              </button>
            </div>
            <div className="mt-4 divide-y divide-gray-300">
              <div className="py-3 flex justify-between items-center">
                <div>
                  <p className="font-semibold">General Consultation</p>
                  <p className="text-sm text-gray-500">
                    Annual routine checkup and weight measurement.
                  </p>
                </div>
                <span className="text-sm text-gray-500">Yesterday</span>
              </div>
            </div>
          </div>
        )}

        {/* VACCINATIONS TAB */}
        {activeTab === "vaccinations" && (
          <div className="rounded-md border border-gray-300 bg-white p-6">
            <div className="flex items-center justify-between pb-4 border-b border-gray-300">
              <h2 className="text-lg font-semibold text-gray-900">
                Vaccination History
              </h2>
              <button className="rounded-md bg-accent px-3.5 py-2 text-sm font-medium text-white hover:opacity-90">
                + Add Vaccination
              </button>
            </div>
            <div className="mt-4 divide-y divide-gray-300">
              <div className="py-3 flex justify-between items-center">
                <div>
                  <p className="font-semibold">Rabies Vaccine</p>
                  <p className="text-sm text-gray-500">
                    Administered by Dr. Jenkins
                  </p>
                </div>
                <span className="rounded-full border border-gray-300 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800">
                  Due in 3 days
                </span>
              </div>
            </div>
          </div>
        )}

        {/* DOCUMENTS TAB */}
        {activeTab === "documents" && (
          <div className="rounded-md border border-gray-300 bg-white p-6">
            <div className="flex items-center justify-between pb-4 border-b border-gray-300">
              <h2 className="text-lg font-semibold text-gray-900">
                Documents & Files
              </h2>
              <button className="rounded-md bg-accent px-3.5 py-2 text-sm font-medium text-white hover:opacity-90">
                + Upload Document
              </button>
            </div>
            <p className="mt-4 text-sm text-gray-500">
              Bloodwork results, lab certificates, and adoption papers for{" "}
              {petData.name}.
            </p>
          </div>
        )}

        {/* SHARE RECORD TAB */}
        {activeTab === "share" && (
          <div className="mx-auto max-w-md rounded-md border border-gray-300 bg-white p-6 text-center shadow-xs">
            <h2 className="text-lg font-semibold text-gray-900">
              Share {petData.name}'s Medical Record
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Scan this QR code or copy the link to share access with clinics or
              sitters.
            </p>

            <div className="mt-6 flex justify-center">
              <div className="flex h-48 w-48 items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50">
                <IconQrcode className="h-32 w-32 text-gray-700" />
              </div>
            </div>

            <button
              onClick={handleCopyLink}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md border border-gray-300 bg-white py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              {copied ? (
                <>
                  <IconCheck className="h-4 w-4 text-emerald-600" />
                  <span>Link Copied!</span>
                </>
              ) : (
                <>
                  <IconCopy className="h-4 w-4" />
                  <span>Copy Shareable Link</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
