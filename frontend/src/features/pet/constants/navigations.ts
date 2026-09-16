export const petNavLinks = () => [
  {
    name: "Overview",
    path: `.`,
    normalizedPath: "overview",
    roles: ["OWNER", "VETERINARIAN"],
  },
  {
    name: "Records",
    path: `records`,
    normalizedPath: "records",
    roles: ["OWNER", "VETERINARIAN"],
  },
  {
    name: "Appointments",
    path: `appointments`,
    normalizedPath: "appointments",
    roles: ["OWNER"],
  },
  {
    name: "Documents",
    path: `documents`,
    normalizedPath: "documents",
    roles: ["OWNER", "VETERINARIAN"],
  },
];
