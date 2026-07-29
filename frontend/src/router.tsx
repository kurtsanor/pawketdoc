import { createBrowserRouter } from "react-router-dom";
import { LoginPage, RegisterPage } from "./features/auth";
import { AuthLayout } from "./features/auth/layouts/auth-layout";
import MainLayout from "./shared/layouts/main-layout";
import { PetsPage } from "./features/pet";
import { PetOwnerDashboardPage } from "./features/pet-owner";

/**
 * The router for the application.
 * Responsible for defining the routes and their corresponding components.
 */
const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "register",
        element: <RegisterPage />,
      },
    ],
  },
  {
    element: <MainLayout />,
    children: [
      {
        path: "pets",
        element: <PetsPage />,
      },
      {
        path: "dashboard",
        element: <PetOwnerDashboardPage />,
      },
    ],
  },
]);

export default router;
