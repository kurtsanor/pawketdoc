import type { ReactNode } from "react";

interface EmptyPlaceholderProps {
  title?: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

/**
 * A centered empty state for views that do not have content to display yet.
 */
export default function EmptyPlaceholder({
  title = "Nothing here yet",
  description,
  action,
  className = "",
}: EmptyPlaceholderProps) {
  return (
    <section
      className={`flex w-full flex-col items-center justify-center px-6 py-12 text-center ${className}`}
      aria-label={title}
    >
      <img
        src="/empty-state-illustration.svg"
        alt=""
        aria-hidden="true"
        className="mb-6 w-full max-w-md h-60"
      />
      <div className="flex max-w-md flex-col items-center">
        <h2 className="text-xl font-semibold tracking-tight text-secondary">
          {title}
        </h2>
        {description && (
          <p className="mt-2 text-sm leading-6 text-neutral-500">
            {description}
          </p>
        )}
        {action && <div className="mt-6">{action}</div>}
      </div>
    </section>
  );
}
