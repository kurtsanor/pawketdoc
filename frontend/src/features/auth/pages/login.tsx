import { Link } from "react-router-dom";
import GoogleButton from "../components/google-button";

/**
 * Renders the login page.
 */
export const LoginPage = () => {
  return (
    <div className="flex flex-col justify-center">
      <h1 className="text-2xl font-semibold mb-2">Login to your account</h1>
      <h2 className="text-zinc-500 mb-5">
        Dont have an account?{" "}
        <Link to="/register" className="text-black font-semibold">
          Sign up
        </Link>
      </h2>
      <GoogleButton />
      {/* separator */}
      <div className="relative my-5">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-neutral-200" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-white px-2 text-zinc-500">OR</span>
        </div>
      </div>

      <h1>Email</h1>
      <input
        type="email"
        className="border border-neutral-200 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent-hover mb-4"
        placeholder="you@example.com"
      />

      <h1>Password</h1>
      <input
        type="password"
        className="border border-neutral-200 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent-hover mb-4"
        placeholder="••••••••"
      />

      <label className="flex items-center">
        <input
          type="checkbox"
          className="form-checkbox h-4 w-4 text-blue-500 focus:ring-blue-500 border-neutral-200 rounded"
        />
        <span className="ml-2 text-sm text-zinc-600">Remember me</span>
      </label>

      <button className="mt-4 w-full rounded-md bg-accent py-2 px-4 text-white hover:bg-accent-hover transition">
        Login
      </button>
    </div>
  );
};
