import { useLocation } from "react-router-dom";
import { Breadcrumbs } from "../components/bread-crumbs";

export const Topbar = () => {
  const pathnames = useLocation().pathname.split("/").filter(Boolean);

  //Map the pathnames to the breadcrumb format
  const items = pathnames.map((segment, index) => {
    const href = `/${pathnames.slice(0, index + 1).join("/")}`;
    const label = segment.charAt(0).toUpperCase() + segment.slice(1);
    return { label, href };
  });

  // console.log("pathnames: ", pathnames);

  return (
    <div className="p-4">
      <Breadcrumbs items={items} />
    </div>
  );
};
