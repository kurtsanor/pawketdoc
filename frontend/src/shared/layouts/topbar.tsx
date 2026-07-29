import { Breadcrumbs } from "../components/bread-crumbs";

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Pets", href: "/pets" },
  { label: "Bella", href: "/pets/bella" },
  { label: "Vaccinations" }, // Current page (no href needed)
];

export const Topbar = () => {
  return (
    <div>
      <Breadcrumbs items={breadcrumbItems} />
    </div>
  );
};
