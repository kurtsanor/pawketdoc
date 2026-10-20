// shared/components/password-input.tsx
import { forwardRef, useState } from "react";
import { IconEye, IconEyeOff } from "@tabler/icons-react";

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
          className={`w-full border border-neutral-300 rounded-md py-2 pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3 ${className}`}
          {...props}
        />

        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="absolute inset-y-0 right-3 flex items-center text-zinc-500 transition hover:text-zinc-700 focus:outline-none focus:text-zinc-700"
        >
          {visible ? <IconEyeOff size={20} /> : <IconEye size={20} />}
        </button>
      </div>
    );
  },
);

PasswordInput.displayName = "PasswordInput";
