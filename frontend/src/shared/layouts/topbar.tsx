import { useMatches, type UIMatch } from "react-router-dom";
import { Breadcrumbs } from "../components/bread-crumbs";

interface CustomHandle {
  breadcrumb?: ((data: any) => React.ReactNode) | React.ReactNode;
}

export const Topbar = () => {
  const matches = useMatches() as UIMatch<unknown, CustomHandle>[];

  const items = matches
    .filter((match) => match.handle?.breadcrumb)
    .map((match) => {
      const breadcrumb = match.handle!.breadcrumb;

      // Safely check if breadcrumb is a function or a static value
      const label =
        typeof breadcrumb === "function"
          ? breadcrumb(match.loaderData)
          : breadcrumb;

      return {
        label,
        href: match.pathname,
      };
    });

  return (
    <div className="p-4">
      <Breadcrumbs items={items} />
    </div>
  );
};
