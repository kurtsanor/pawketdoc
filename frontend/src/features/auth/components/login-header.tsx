import { Link } from "react-router-dom";

/**
 * The header for the login page.
 * @returns The login header component.
 */
export const LoginHeader = () => {
  return (
    <>
      <h1 className="text-2xl font-semibold mb-1 tracking-tight">
        Login to your account
      </h1>
      <h2 className="text-zinc-500 mb-5">
        Dont have an account?{" "}
        <Link to="/register" className="text-black underline">
          Sign up
        </Link>
      </h2>
    </>
  );
};
