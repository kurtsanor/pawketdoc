import {
  IconAdjustmentsAlt,
  IconFolder,
  IconLayoutDashboard,
  IconPaw,
  IconShare,
  IconShare2,
  IconUser,
} from "@tabler/icons-react";

export const navLinks = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: IconLayoutDashboard,
    normalizedPath: "dashboard",
    roles: ["OWNER"],
  },
  {
    name: "Dashboard",
    path: "/lgu",
    icon: IconLayoutDashboard,
    normalizedPath: "lgu",
    roles: ["LGU"],
  },
  {
    name: "Pets",
    path: "/pets",
    icon: IconPaw,
    normalizedPath: "pets",
    roles: ["OWNER"],
  },

  {
    name: "Shared with me",
    path: "/shared",
    icon: IconShare2,
    normalizedPath: "shared",
    roles: ["VETERINARIAN"],
  },
  {
    name: "Clinical Records",
    path: "/clinical-records",
    icon: IconFolder,
    normalizedPath: "clinical-records",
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
  {
    name: "Account",
    path: "/account",
    icon: IconAdjustmentsAlt,
    normalizedPath: "account",
    roles: ["ADMIN", "VETERINARIAN", "OWNER"],
  },
];
