import { Link } from "react-router-dom";

/**
 * The login form component that allows users to enter their email and password to log in.
 * @returns The login form component.
 */
export const LoginForm = () => {
  return (
    <>
      <h1>Email</h1>
      <input
        type="email"
        className="border border-neutral-200 rounded-md py-2 px-4 focus:outline-none focus:ring-1 focus:ring-accent focus:ring-offset-3 mb-4"
        placeholder="you@example.com"
      />

      <h1>Password</h1>
      <input
        type="password"
        className="border border-neutral-200 rounded-md py-2 px-4 focus:outline-none focus:ring-1 focus:ring-accent focus:ring-offset-3 mb-4"
        placeholder="••••••••"
      />

      <label className="flex items-center">
        <input
          type="checkbox"
          className="form-checkbox h-4 w-4 text-blue-500 focus:ring-blue-500 border-neutral-200 rounded"
        />
        <span className="ml-2 text-sm text-zinc-600">Remember me</span>
      </label>

      <Link
        to="/dashboard"
        className="mt-4 w-full rounded-md bg-accent py-2 px-4 text-center text-white hover:bg-accent-hover transition"
      >
        Login
      </Link>
    </>
  );
};
