import { useLogin } from "../hooks/useLogin";
import { useForm } from "react-hook-form";
import type { LoginRequest } from "../types/auth.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../schemas/login.schema";
import { Button } from "@/shared/components/button";
import { Link } from "react-router-dom";

/**
 * The login form component that allows users to enter their email and password to log in.
 * @returns The login form component.
 */
export const LoginForm = () => {
  const { mutate: login, isPending } = useLogin();

  /**
   * Handles the form management for user login.
   * Manages the validation and submission of the login form using react-hook-form and zod for schema validation.
   */
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginRequest>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  return (
    <form
      className="flex flex-col"
      onSubmit={handleSubmit((data) => login(data))}
    >
      <div className="mb-4 flex flex-col">
        <h1 className="mb-1">Email</h1>
        <input
          type="email"
          className="border border-neutral-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
          placeholder="you@example.com"
          {...register("email")}
          disabled={isSubmitting || isPending}
        />
        {errors.email && (
          <p className="text-red-error text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      <div className="mb-4 flex flex-col">
        <h1 className="mb-1">Password</h1>
        <input
          type="password"
          className="border border-neutral-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
          placeholder="••••••••"
          {...register("password")}
          disabled={isSubmitting || isPending}
        />
        {errors.password && (
          <p className="text-red-error text-sm mt-1">
            {errors.password.message}
          </p>
        )}
      </div>

      <label className="flex items-center mb-4">
        <input
          type="checkbox"
          className="form-checkbox h-4 w-4 text-blue-500 focus:ring-2 focus:ring-accent border-neutral-300 rounded"
        />
        <span className="ml-2 text-sm text-zinc-600">Remember me</span>
      </label>

      <Button
        className="font-medium hover:cursor-pointer"
        isLoading={isPending}
      >
        Log in
      </Button>
      <p className="text-zinc-500 mt-5 text-center text-sm">
        Dont have an account?{" "}
        <Link to="/register" className="text-black underline">
          Sign up
        </Link>
      </p>
    </form>
  );
};
