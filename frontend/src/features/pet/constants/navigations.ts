import {
  IconCalendarEvent,
  IconClipboardList,
  IconFileText,
  IconLayoutDashboard,
} from "@tabler/icons-react";

export const petNavLinks = () => [
  {
    name: "Overview",
    path: `.`,
    normalizedPath: "overview",
    icon: IconLayoutDashboard,
    roles: ["OWNER", "VETERINARIAN"],
  },
  {
    name: "Records",
    path: `records`,
    normalizedPath: "records",
    icon: IconClipboardList,
    roles: ["OWNER", "VETERINARIAN"],
  },
  {
    name: "Calendar",
    path: `appointments`,
    normalizedPath: "appointments",
    icon: IconCalendarEvent,
    roles: ["OWNER"],
  },
  {
    name: "Documents",
    path: `documents`,
    normalizedPath: "documents",
    icon: IconFileText,
    roles: ["OWNER", "VETERINARIAN"],
  },
];
