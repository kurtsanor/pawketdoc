import { createBrowserRouter } from "react-router-dom";
import { LoginPage, RegisterPage } from "./features/auth";
import { AuthLayout } from "./features/auth/layouts/auth-layout";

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
]);

export default router;
