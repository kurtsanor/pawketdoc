import { useLocation, useMatches } from "react-router-dom";
import { Breadcrumbs } from "../components/bread-crumbs";

interface Match {
  handle?: {
    breadcrumb?: string;
  };
  pathname: string;
}

export const Topbar = () => {
  // const pathnames = useLocation().pathname.split("/").filter(Boolean);

  // //Map the pathnames to the breadcrumb format
  // const items = pathnames.map((segment, index) => {
  //   const href = `/${pathnames.slice(0, index + 1).join("/")}`;
  //   const label = segment.charAt(0).toUpperCase() + segment.slice(1);
  //   return { label, href };
  // });

  const matches = useMatches() as Match[];

  // console.log(matches);

  const items = matches
    .filter((match) => match.handle?.breadcrumb)
    .map((match: any) => ({
      label: match.handle.breadcrumb,
      href: match.pathname,
    }));

  // console.log("items: ", items);

  return (
    <div className="p-4">
      <Breadcrumbs items={items} />
    </div>
  );
};
