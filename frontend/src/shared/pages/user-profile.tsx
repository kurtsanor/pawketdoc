import {
  IconUserCircle,
  IconMail,
  IconMapPin,
  IconShieldCheck,
  IconDownload,
  IconAlertTriangle,
} from "@tabler/icons-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../../features/auth/hooks/useAuth";
import { useExportPetData } from "../../features/export/hooks/useExportPetData";
import { deleteMyAccount } from "../../features/user/api/delete-my-account";
import { EditProfileForm } from "../../features/user/components/edit-profile-form";
import { Header } from "../components/header";
import { userImages } from "../constants/user-images";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const UserProfilePage = () => {
  const { data: authResponse, isLoading } = useAuth();
  const queryClient = useQueryClient();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [userImage] = useState(
    () => userImages[Math.floor(Math.random() * userImages.length)],
  );
  const exportPetDataMutation = useExportPetData();
  const deleteAccountMutation = useMutation({
    mutationFn: deleteMyAccount,
    onSuccess: () => {
      window.location.href = "/login";
      queryClient.removeQueries({ queryKey: ["me"] });
    },
    onError: () => {
      toast.error("We could not delete your account. Please try again.");
    },
  });
  const isActionPending =
    exportPetDataMutation.isPending || deleteAccountMutation.isPending;
  if (isLoading) {
    return <div className="p-6 text-sm text-zinc-500">Loading profile...</div>;
  }

  const userData = authResponse?.data;

  if (!userData) {
    return (
      <div className="p-6 text-sm text-zinc-500">Unable to load profile.</div>
    );
  }

  const isPetOwner = userData.role === "OWNER";

  const user = {
    ...userData,
    name: `${userData.firstName} ${userData.lastName}`,
    role: `${userData.role.charAt(0)}${userData.role.slice(1).toLowerCase()}`,
  };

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

  const handleDeleteAccount = () => {
    if (isActionPending) {
      return;
    }

    setIsDeleteModalOpen(true);
  };

  const confirmDeleteAccount = () => {
    if (isActionPending) {
      return;
    }

    setIsDeleteModalOpen(false);
    deleteAccountMutation.mutate();
  };

  return (
    <>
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
              {isPetOwner && (
                <a
                  href="#data-privacy"
                  className="block border-l-2 border-transparent px-3 py-2 text-base text-zinc-500 hover:text-zinc-900"
                >
                  Data and privacy
                </a>
              )}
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
                  {isPetOwner && !isEditing && (
                    <button
                      type="button"
                      onClick={() => setIsEditing(true)}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
                    >
                      Edit profile
                    </button>
                  )}
                </div>

                {isPetOwner && isEditing && (
                  <EditProfileForm
                    initial={{
                      firstName: userData.firstName,
                      lastName: userData.lastName,
                      location: userData.location,
                    }}
                    onDone={() => setIsEditing(false)}
                  />
                )}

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
                  <h2 className="text-xl font-semibold text-zinc-900">
                    Account
                  </h2>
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

              {isPetOwner && (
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
                          Download your pets and records before deleting your
                          account.
                        </p>
                      </div>
                      <button
                        onClick={() => exportPetDataMutation.mutate()}
                        disabled={isActionPending}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <IconDownload size={16} />
                        {exportPetDataMutation.isPending
                          ? "Preparing export..."
                          : "Export my data"}
                      </button>
                    </div>
                    <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="font-medium text-red-700">
                          Delete account
                        </h3>
                        <p className="mt-1 max-w-xl text-sm text-zinc-500">
                          Permanently delete your PawketDoc account. Your pets
                          and related records will remain available.
                        </p>
                      </div>
                      <button
                        onClick={handleDeleteAccount}
                        disabled={isActionPending}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-red-200 bg-white px-3 py-2 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <IconAlertTriangle size={16} />
                        {deleteAccountMutation.isPending
                          ? "Deleting account..."
                          : "Delete my account"}
                      </button>
                    </div>
                  </div>
                </section>
              )}
            </div>
          </section>
        </div>
      </div>

      {isDeleteModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (!isActionPending && event.target === event.currentTarget) {
              setIsDeleteModalOpen(false);
            }
          }}
        >
          <div
            className="w-full max-w-md rounded-md bg-white p-6 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-account-title"
            aria-describedby="delete-account-description"
          >
            <div className="flex items-start gap-3">
              <IconAlertTriangle
                className="mt-0.5 shrink-0 text-red-600"
                size={22}
              />
              <div>
                <h2
                  id="delete-account-title"
                  className="text-lg font-semibold text-zinc-900"
                >
                  Delete your account?
                </h2>
                <p
                  id="delete-account-description"
                  className="mt-2 text-sm leading-6 text-zinc-600"
                >
                  Your account will be permanently deleted. Your pets, records,
                  documents, and access entries will remain available.
                </p>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsDeleteModalOpen(false)}
                disabled={isActionPending}
                className="rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteAccount}
                disabled={deleteAccountMutation.isPending}
                className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deleteAccountMutation.isPending
                  ? "Deleting..."
                  : "Delete account"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
