import {
  IconUserCircle,
  IconMail,
  IconMapPin,
  IconShieldCheck,
  IconPencil,
  IconDownload,
  IconAlertTriangle,
} from "@tabler/icons-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../../features/auth/hooks/useAuth";
import { Header } from "../components/header";
import { userImages } from "../constants/user-images";

export const UserProfilePage = () => {
  const { data: authResponse, isLoading } = useAuth();
  const [hasOptedOut, setHasOptedOut] = useState(
    () => localStorage.getItem("pawketdoc-opted-out") === "true",
  );

  if (isLoading) {
    return <div className="p-6 text-sm text-zinc-500">Loading profile...</div>;
  }

  const userData = authResponse?.data;

  if (!userData) {
    return (
      <div className="p-6 text-sm text-zinc-500">Unable to load profile.</div>
    );
  }

  const user = {
    ...userData,
    name: `${userData.firstName} ${userData.lastName}`,
    role: `${userData.role.charAt(0)}${userData.role.slice(1).toLowerCase()}`,
  };
  const [userImage] = useState(
    () => userImages[Math.floor(Math.random() * userImages.length)],
  );

  const details = [
    {
      label: "Full Name",
      value: user.name,
      icon: IconUserCircle,
    },
    {
      label: "Email",
      value: user.email,
      icon: IconMail,
    },
    {
      label: "Location",
      value: user.location,
      icon: IconMapPin,
    },
    {
      label: "Role",
      value: user.role,
      icon: IconShieldCheck,
    },
  ];

  const handleExportData = () => {
    const exportData = {
      exportedAt: new Date().toISOString(),
      profile: user,
    };
    const file = new Blob([JSON.stringify(exportData, null, 2)], {
      type: "application/json",
    });
    const downloadUrl = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = "pawketdoc-account-data.json";
    link.click();
    URL.revokeObjectURL(downloadUrl);
    toast.success("Your account data is ready to download.");
  };

  const handleOptOut = () => {
    if (
      !hasOptedOut &&
      !window.confirm(
        "Opting out will stop PawketDoc from using your data for product improvements. Continue?",
      )
    ) {
      return;
    }

    const nextValue = !hasOptedOut;
    localStorage.setItem("pawketdoc-opted-out", String(nextValue));
    setHasOptedOut(nextValue);
    toast.success(
      nextValue
        ? "You have opted out of PawketDoc data use."
        : "You have opted back in to PawketDoc data use.",
    );
  };

  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-6xl p-6">
        <Header
          title="Settings"
          subtitle="Manage your PawketDoc profile, preferences, and data."
        />

        <section className="mt-8 grid gap-8 lg:grid-cols-[180px_1fr]">
          <nav aria-label="Settings sections" className="hidden lg:block">
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Account
            </p>
            <a
              href="#profile"
              className="mt-3 block border-l-2 border-accent px-3 py-2 text-base font-semibold text-zinc-900"
            >
              Public profile
            </a>
            <a
              href="#account"
              className="block border-l-2 border-transparent px-3 py-2 text-base text-zinc-500 hover:text-zinc-900"
            >
              Account
            </a>
            <a
              href="#data-privacy"
              className="block border-l-2 border-transparent px-3 py-2 text-base text-zinc-500 hover:text-zinc-900"
            >
              Data and privacy
            </a>
          </nav>

          <div className="min-w-0 space-y-8">
            <section id="profile" className="scroll-mt-6">
              <div className="border-b border-neutral-200 pb-4">
                <h2 className="text-xl font-semibold text-zinc-900">
                  Public profile
                </h2>
                <p className="mt-1 text-sm text-zinc-500">
                  The information associated with your PawketDoc account.
                </p>
              </div>

              <div className="flex flex-col gap-3 border-b border-neutral-200 py-6 sm:flex-row sm:items-center">
                <div className="relative h-17 w-17 shrink-0 overflow-hidden rounded-full bg-neutral-200">
                  <img
                    src={userImage}
                    alt={user.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-xl font-semibold tracking-tight text-zinc-900 leading-tight">
                    {user.name}
                  </h3>
                  <p className="text-zinc-500 leading-snug">{user.role}</p>
                </div>
                {/* <button className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50">
                  <IconPencil size={16} />
                  Edit profile
                </button> */}
              </div>

              <dl className="divide-y divide-neutral-200">
                {details.slice(0, 3).map((item) => {
                  return (
                    <div
                      key={item.label}
                      className="grid gap-2 py-4 sm:grid-cols-[180px_1fr] sm:items-center"
                    >
                      <dt className="flex items-center gap-2 text-sm font-medium text-zinc-500">
                        {item.label}
                      </dt>
                      <dd className="wrap-break-word text-sm font-medium text-zinc-900">
                        {item.value}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </section>

            <section id="account" className="scroll-mt-6">
              <div className="border-b border-neutral-200 pb-4">
                <h2 className="text-xl font-semibold text-zinc-900">Account</h2>
                <p className="mt-1 text-sm text-zinc-500">
                  Account access and membership details.
                </p>
              </div>
              <dl className="divide-y divide-neutral-200">
                {details.slice(3).map((item) => {
                  return (
                    <div
                      key={item.label}
                      className="grid gap-2 py-4 sm:grid-cols-[180px_1fr] sm:items-center"
                    >
                      <dt className="flex items-center gap-2 text-sm font-medium text-zinc-500">
                        {item.label}
                      </dt>
                      <dd className="text-sm font-medium text-zinc-900">
                        {item.value}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </section>

            <section id="data-privacy" className="scroll-mt-6">
              <div className="border-b border-neutral-200 pb-4">
                <h2 className="text-xl font-semibold text-zinc-900">
                  Data and privacy
                </h2>
                <p className="mt-1 text-sm text-zinc-500">
                  Control your data and product improvement preferences.
                </p>
              </div>
              <div className="divide-y divide-neutral-200 border-b border-neutral-200">
                <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-medium text-zinc-900">
                      Export your data
                    </h3>
                    <p className="mt-1 max-w-xl text-sm text-zinc-500">
                      Download a JSON copy of your PawketDoc account
                      information.
                    </p>
                  </div>
                  <button
                    onClick={handleExportData}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
                  >
                    <IconDownload size={16} />
                    Export my data
                  </button>
                </div>
                <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-medium text-zinc-900">
                      PawketDoc data use
                    </h3>
                    <p className="mt-1 max-w-xl text-sm text-zinc-500">
                      Opt out of using your account activity to improve
                      PawketDoc.
                    </p>
                  </div>
                  <button
                    onClick={handleOptOut}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-red-200 bg-white px-3 py-2 text-sm font-medium text-red-700 transition-colors hover:bg-red-50"
                  >
                    <IconAlertTriangle size={16} />
                    {hasOptedOut ? "Opt back in" : "Opt out of PawketDoc"}
                  </button>
                </div>
              </div>
            </section>
          </div>
        </section>
      </div>
    </div>
  );
};
