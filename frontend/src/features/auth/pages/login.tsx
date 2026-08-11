import { Divider } from "@/shared/components/divider";
import GoogleButton from "../components/google-button";
import { LoginHeader } from "../components/login-header";
import { LoginForm } from "../components/login-form";

/**
 * Renders the login page.
 * @returns The login page component.
 */
export const LoginPage = () => {
  return (
    <div className="flex flex-col justify-center">
      <LoginHeader />
      <GoogleButton />
      <Divider />
      <LoginForm />
    </div>
  );
};
