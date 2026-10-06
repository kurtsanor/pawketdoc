import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { verifyEmail } from "../api/verify-email";

type VerificationState = "verifying" | "success" | "error";

export const VerifyEmailPage = () => {
  const [searchParams] = useSearchParams();
  const [state, setState] = useState<VerificationState>("verifying");
  const [message, setMessage] = useState("Verifying your email address...");

  useEffect(() => {
    const token = searchParams.get("token");

    if (!token) {
      setState("error");
      setMessage("This verification link is invalid or has expired.");
      return;
    }

    verifyEmail(token)
      .then((response) => {
        setState("success");
        setMessage(response.message);
      })
      .catch((error: { response?: { data?: { message?: string } } }) => {
        setState("error");
        setMessage(
          error.response?.data?.message ||
            "This verification link is invalid or has expired.",
        );
      });
  }, [searchParams]);

  return (
    <div className="rounded-lg border border-neutral-200 bg-white p-8 text-center">
      <h1 className="mb-3 text-2xl font-semibold">
        {state === "success" ? "Email verified" : "Email verification"}
      </h1>
      <p className="mb-6 text-zinc-600">{message}</p>
      {state === "success" && (
        <Link
          to="/login"
          className="inline-block rounded-md bg-accent px-5 py-2 font-medium text-white"
        >
          Go to Login
        </Link>
      )}
      {state === "error" && (
        <Link to="/login" className="text-black underline">
          Return to Login
        </Link>
      )}
    </div>
  );
};
