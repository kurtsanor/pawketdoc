import { Outlet } from "react-router-dom";
import { AuthHero } from "../components/auth-hero";
import { FormContainer } from "../components/form-container";

/**
 * The layout for the authentication pages.
 * @returns The authentication layout component.
 */
export const AuthLayout = () => {
  return (
    <div className="flex min-h-screen w-full">
      {/* Left Column */}
      <AuthHero />
      {/* Right Column */}
      <FormContainer>
        <Outlet />
      </FormContainer>
    </div>
  );
};
