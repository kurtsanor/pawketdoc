import {
  IconUserCircle,
  IconMail,
  IconPhone,
  IconMapPin,
  IconCalendar,
  IconShieldCheck,
  IconPencil,
  IconArrowRight,
} from "@tabler/icons-react";

export const UserProfilePage = () => {
  const user = {
    name: "Maria Santos",
    role: "Pet Owner",
    email: "maria.santos@example.com",
    phone: "+63 912 345 6789",
    location: "Makati City, Metro Manila",
    joinedAt: "2024-08-15",
    avatarUrl: "/src/assets/user.jpg",
    bio: "Simple profile for managing account details and pet access.",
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
      label: "Phone",
      value: user.phone,
      icon: IconPhone,
    },
    {
      label: "Location",
      value: user.location,
      icon: IconMapPin,
    },
    {
      label: "Member Since",
      value: new Date(user.joinedAt).toLocaleDateString("en-PH", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      icon: IconCalendar,
    },
    {
      label: "Role",
      value: user.role,
      icon: IconShieldCheck,
    },
  ];

  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-5xl p-4">
        <div>
          <h1 className="text-3xl font-bold">Profile</h1>
          <p className="text-lg opacity-80">
            Manage your account details and access information.
          </p>
        </div>

        <section className="mt-6 grid gap-6 lg:grid-cols-[320px_1fr]">
          {/* Left profile column */}
          <div className="rounded-md border border-neutral-200 bg-white p-5">
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="h-28 w-28 rounded-full border border-neutral-200 object-cover"
                />
                <div className="absolute -bottom-2 -right-2 rounded-full border border-neutral-200 bg-white p-2">
                  <IconShieldCheck className="h-4 w-4 text-emerald-600" />
                </div>
              </div>

              <h2 className="mt-5 text-2xl font-bold tracking-tight">
                {user.name}
              </h2>
              <p className="mt-1 text-sm text-zinc-500">{user.role}</p>

              <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-500">
                {user.bio}
              </p>

              <button className="mt-5 inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-4 py-2 font-medium text-zinc-700 transition-colors hover:bg-zinc-50">
                <IconPencil size={18} />
                Edit Profile
              </button>
            </div>
          </div>

          {/* Right details panel */}
          <div className="rounded-md border border-neutral-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">Account Details</h2>
                <p className="text-sm text-zinc-500">
                  Basic contact and account information.
                </p>
              </div>
              <IconArrowRight className="text-zinc-400" />
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {details.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 rounded-md border border-neutral-200 p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-neutral-100 text-zinc-700">
                      <Icon size={20} />
                    </div>
                    <div className="min-w-0">
                      <dt className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                        {item.label}
                      </dt>
                      <dd className="mt-1 break-words text-sm font-medium text-zinc-900">
                        {item.value}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
