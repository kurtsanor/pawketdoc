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
    <div className="min-w-0 max-w-full overflow-hidden border-b border-neutral-200 bg-white px-4 py-3.5 sm:min-h-13 sm:max-h-13 sm:overflow-visible sticky top-[56px] z-15">
      {
        // TODO: This literally leads and defaults to the log-in screen. This does not seem
        // to be convenient UX behaviour. I set this to the owner dashboard link for now, but it must
        // always default to the correct dashboard link based on the users' roles.
      }
      <Breadcrumbs items={items} homeHref="/dashboard" />
    </div>
  );
};
