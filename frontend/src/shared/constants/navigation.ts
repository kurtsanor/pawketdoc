import {
  IconFolder,
  IconLayoutDashboard,
  IconPaw,
  IconShare,
  IconUser,
} from "@tabler/icons-react";

export const navLinks = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: IconLayoutDashboard,
    normalizedPath: "dashboard",
    roles: ["admin", "vet", "petOwner"],
  },
  {
    name: "Pets",
    path: "/pets",
    icon: IconPaw,
    normalizedPath: "pets",
    roles: ["petOwner"],
  },
  {
    name: "Profile",
    path: "/profile",
    icon: IconUser,
    normalizedPath: "profile",
    roles: ["admin", "vet", "petOwner"],
  },
  {
    name: "Shared with me",
    path: "/shared",
    icon: IconShare,
    normalizedPath: "shared",
    roles: ["vet"],
  },
  {
    name: "Verifications",
    path: "/verifications",
    icon: IconFolder,
    normalizedPath: "verifications",
    roles: ["admin"],
  },
];
