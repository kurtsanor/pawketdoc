import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  loadingText?: string;
  icon?: React.ReactNode;
}

/**
 * A reusable button component that supports loading states, icons, and custom styles.
 * @param {ButtonProps} props - The properties for the button component.
 * @returns A button element with optional loading state and icon.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className = "",
      isLoading,
      loadingText = "Loading...",
      icon,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    const baseStyles =
      "flex items-center justify-center rounded-md bg-accent py-2 px-4 text-center text-white transition-all duration-200 hover:bg-accent-hover active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`${baseStyles} ${className}`}
        {...props}
      >
        {isLoading ? (
          <>
            {/* Loading Spinner */}
            <svg
              className="mr-2 h-4 w-4 animate-spin text-current"
              xmlns="http://w3.org"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>{loadingText}</span>
          </>
        ) : (
          <>
            {/* Render icon  only when NOT loading */}
            {icon && (
              <span className="mr-2 inline-flex items-center justify-center">
                {icon}
              </span>
            )}
            <span>{children}</span>
          </>
        )}
      </button>
    );
  },
);

Button.displayName = "Button";
