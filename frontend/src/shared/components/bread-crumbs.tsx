import { IconChevronRight, IconHomeFilled } from "@tabler/icons-react";
import { Link } from "react-router-dom";

/**
 * @param {Object[]} items - Array of breadcrumb objects (excluding Home).
 * @param {string} items[].label - Display text for the link/crumb.
 * @param {string} [items[].href] - Target URL (omit or leave empty for current page).
 * @param {string} [homeHref="/"] - Custom URL for the Home icon button (defaults to "/").
 */
export const Breadcrumbs = ({
  items = [],
  homeHref = "/",
}: {
  items?: Array<{ label: React.ReactNode; href?: string }>;
  homeHref?: string;
}) => {
  return (
    <nav aria-label="Breadcrumb" className="min-w-0 w-full overflow-x-auto">
      <ol className="flex min-w-max items-center gap-2 pb-1 text-gray-500">
        {/* Always present Home Icon Button */}
        <li className="flex items-center">
          {items.length === 0 ? (
            /* Current Page (if on Home) */
            <span
              aria-current="page"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-white shadow-sm"
            >
              <IconHomeFilled className="h-5 w-5 fill-white" />
            </span>
          ) : (
            /* Home Link Button */
            <Link
              to={homeHref}
              aria-label="Home"
              className="flex items-center justify-center rounded-full transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              <span className="flex h-6.5 w-6.5 items-center justify-center rounded-full text-white">
                <IconHomeFilled className="h-5 w-5 fill-accent" />
              </span>
            </Link>
          )}
        </li>

        {/* Dynamic Crumb Items */}
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.href} className="flex shrink-0 items-center gap-2">
              {/* Chevron Separator before every item */}
              <IconChevronRight
                className="h-4 w-4 shrink-0 text-gray-400"
                aria-hidden="true"
              />

              {isLast ? (
                /* Current Page */
                <span
                  aria-current="page"
                  className="block max-w-[60vw] truncate font-semibold text-gray-900 sm:max-w-[28rem]"
                >
                  {item.label}
                </span>
              ) : (
                /* Intermediate Page Link */
                <Link
                  to={item.href || "#"}
                  className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-gray-900"
                >
                  <span className="block max-w-[160px] truncate">{item.label}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
