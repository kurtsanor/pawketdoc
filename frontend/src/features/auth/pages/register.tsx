import { RegisterForm } from "../components/register-form";
import { RegisterHeader } from "../components/register-header";

/**
 * Renders the register page.
 * @returns The register page component.
 */
export const RegisterPage = () => {
  return (
    <div className="flex flex-col justify-center">
      <RegisterHeader />
      <RegisterForm />
    </div>
  );
};
