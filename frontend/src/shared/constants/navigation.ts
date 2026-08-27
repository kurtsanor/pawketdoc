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
    roles: ["ADMIN", "VETERINARIAN", "OWNER"],
  },
  {
    name: "Dashboard",
    path: "/lgu",
    icon: IconLayoutDashboard,
    normalizedPath: "lgu",
    roles: ["ADMIN", "LGU"],
  },
  {
    name: "Pets",
    path: "/pets",
    icon: IconPaw,
    normalizedPath: "pets",
    roles: ["OWNER"],
  },
  {
    name: "Account",
    path: "/account",
    icon: IconAdjustmentsAlt,
    normalizedPath: "account",
    roles: ["ADMIN", "VETERINARIAN", "OWNER"],
  },
  {
    name: "Shared with me",
    path: "/shared",
    icon: IconShare,
    normalizedPath: "shared",
    roles: ["VETERINARIAN"],
  },
  {
    name: "Verifications",
    path: "/verifications",
    icon: IconFolder,
    normalizedPath: "verifications",
    roles: ["ADMIN"],
  },
  {
    name: "Users",
    path: "/users",
    icon: IconUser,
    normalizedPath: "users",
    roles: ["ADMIN"],
  },
];
