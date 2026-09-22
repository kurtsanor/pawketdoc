import { Link } from "react-router-dom";

/**
 * The header for the login page.
 * @returns The login header component.
 */
export const LoginHeader = () => {
  return (
    <>
      <h1 className="text-2xl font-semibold mb-1 tracking-tight">
        Welcome back
      </h1>
      <h2 className="text-zinc-500 mb-5">
        Sign in to your account to continue
      </h2>
    </>
  );
};
