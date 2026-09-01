import { Link } from "react-router-dom";

/**
 * The header for the register page.
 * @returns The register header component.
 */
export const RegisterHeader = () => {
  return (
    <>
      <h1 className="text-2xl font-semibold mb-1 tracking-tight">
        Get started on Pawketdoc
      </h1>
      <h2 className="text-zinc-500 mb-5">
        Already have an account?{" "}
        <Link className="text-black underline" to="/login">
          Sign in
        </Link>
      </h2>
    </>
  );
};
