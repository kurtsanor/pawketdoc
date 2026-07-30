export const petNavLinks = (petId: string) => [
  {
    name: "Overview",
    path: `/pets/${petId}/overview`,
    normalizedPath: "overview",
  },
  {
    name: "Records",
    path: `/pets/${petId}/records`,
    normalizedPath: "records",
  },
  {
    name: "Vaccinations",
    path: `/pets/${petId}/vaccinations`,
    normalizedPath: "vaccinations",
  },
  {
    name: "Documents",
    path: `/pets/${petId}/documents`,
    normalizedPath: "documents",
  },
];
