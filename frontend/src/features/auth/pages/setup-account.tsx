import { useState } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import axiosInstance from "@/lib/axios";
import toast from "react-hot-toast";
import { Button } from "@/shared/components/button";

export const SetupAccountPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const token = searchParams.get("token") ?? "";

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password.length < 8) {
      toast("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      toast("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    try {
      await axiosInstance.post("/api/auth/setup-account", {
        token,
        password,
        confirmPassword,
      });
      toast("Account setup completed. You can now log in.");
      navigate("/login");
    } catch (error: unknown) {
      const responseMessage =
        typeof error === "object" &&
        error !== null &&
        "response" in error &&
        typeof error.response === "object" &&
        error.response !== null &&
        "data" in error.response &&
        typeof error.response.data === "object" &&
        error.response.data !== null &&
        "message" in error.response.data &&
        typeof error.response.data.message === "string"
          ? error.response.data.message
          : undefined;
      toast(
        responseMessage ?? "The account setup link is invalid or has expired.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="mb-1 text-2xl font-semibold">Set up your account</h1>
      <p className="mb-5 text-zinc-500">
        Create a password to activate your PawketDoc account.
      </p>
      {!token ? (
        <p className="text-red-error">This account setup link is invalid.</p>
      ) : (
        <form className="flex flex-col" onSubmit={submit}>
          <label className="mb-4 flex flex-col gap-1">
            <span>Password</span>
            <input
              className="rounded-md border border-neutral-300 px-4 py-2"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={8}
            />
          </label>
          <label className="mb-6 flex flex-col gap-1">
            <span>Confirm password</span>
            <input
              className="rounded-md border border-neutral-300 px-4 py-2"
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
              minLength={8}
            />
          </label>
          <Button
            type="submit"
            isLoading={isSubmitting}
            disabled={isSubmitting}
          >
            Complete setup
          </Button>
          <Link className="mt-4 text-center text-sm underline" to="/login">
            Return to login
          </Link>
        </form>
      )}
    </div>
  );
};
