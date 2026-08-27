import { useAuth } from "@/features/auth/hooks/useAuth";
import { Navigate, Outlet } from "react-router-dom";

/**
 * Guard component that protects routes from being accessed by unauthenticated users.
 * It checks if the user is authenticated using the `useAuth` hook.
 * If the user is authenticated, it renders the child routes using `Outlet`.
 * If not, it redirects the user to the sign-in page.
 * @returns the child routes if authenticated, or a redirect to the sign-in page if not
 */
export const ProtectedRoute = () => {
  const { data: user, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return user ? <Outlet /> : <Navigate to="/sign-in" replace />;
};
