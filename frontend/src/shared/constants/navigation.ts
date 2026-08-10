import {
  IconAdjustmentsAlt,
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
    name: "Dashboard",
    path: "/lgu",
    icon: IconLayoutDashboard,
    normalizedPath: "lgu",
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
    name: "Account",
    path: "/account",
    icon: IconAdjustmentsAlt,
    normalizedPath: "account",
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
  {
    name: "Users",
    path: "/users",
    icon: IconUser,
    normalizedPath: "users",
    roles: ["admin"],
  },
];
