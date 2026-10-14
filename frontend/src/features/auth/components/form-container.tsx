import { Link } from "react-router-dom";

/**
 * The container for the authentication form.
 * @param param0 The children to render inside the form container.
 * @returns The form container component.
 */
export const FormContainer = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="w-full md:w-7/10 flex flex-col bg-white p-4 md:p-6">
      <div className="mb-10 -ml-2">
        <img src="/pawlogo.png" alt="Logo" className="h-10 w-45" />
      </div>
      {/* Inner Container */}
      <div className="flex justify-center flex-1 items-center">
        <div className="w-full max-w-md">
          {/* Form content*/}
          {children}
          {/* Terms and Privacy */}
          <p className="mt-6 text-sm text-zinc-500 text-center">
            By continuing, you agree to our{" "}
            <Link className="underline" to="/terms">
              Terms of Service
            </Link>{" "}
            <br />
            and{" "}
            <Link className="underline" to="/privacy">
              Privacy Policy.
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};
