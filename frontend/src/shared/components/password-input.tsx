// shared/components/password-input.tsx
import { forwardRef, useState } from "react";

type PasswordInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type"
>;

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className = "", ...props }, ref) => {
    const [visible, setVisible] = useState(false);

    return (
      <div className="relative">
        <input
          ref={ref}
          type={visible ? "text" : "password"}
          className={`w-full border border-neutral-300 rounded-md py-2 pl-4 pr-28 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3 ${className}`}
          {...props}
        />

        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="absolute inset-y-0 right-0 flex items-center pr-16 text-sm text-zinc-500 transition hover:text-zinc-700"
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
    );
  },
);

PasswordInput.displayName = "PasswordInput";
