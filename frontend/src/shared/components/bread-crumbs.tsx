import { IconChevronRight, IconHomeFilled } from "@tabler/icons-react";

/**
 * @param {Object[]} items - Array of breadcrumb objects.
 * @param {string} items[].label - Display text for the link/crumb.
 * @param {string} [items[].href] - Target URL (omit or leave empty for current page).
 */
export const Breadcrumbs = ({ items = [] as any }) => {
  if (!items.length) return null;

  return (
    <nav aria-label="Breadcrumb" className="w-full">
      <ol className="flex items-center gap-2 text-gray-500">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isHome = index === 0;

          return (
            <li key={item.label} className="flex items-center gap-2">
              {/* Separator icon (hidden from screen readers) */}
              {index > 0 && (
                <IconChevronRight
                  className="h-4 w-4 shrink-0 text-gray-400"
                  aria-hidden="true"
                />
              )}

              {isLast ? (
                /* Current Page */
                <span
                  aria-current="page"
                  className="font-semibold text-gray-900"
                >
                  {item.label}
                </span>
              ) : isHome ? (
                /* Home Link with Circular Accent Background & White Filled Icon */
                <a
                  href={item.href || "#"}
                  aria-label={item.label}
                  className="group flex items-center justify-center transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-gray-300 rounded-full"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-white shadow-sm">
                    <IconHomeFilled className="h-5 w-5 fill-white" />
                  </span>
                </a>
              ) : (
                /* Intermediate Links */
                <a
                  href={item.href || "#"}
                  className="inline-flex items-center gap-1 transition-colors hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-300 rounded-sm"
                >
                  <span>{item.label}</span>
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
