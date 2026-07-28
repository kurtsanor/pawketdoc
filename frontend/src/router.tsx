import { createBrowserRouter } from "react-router-dom";
import { LoginPage } from "./features/auth";

/**
 * The router for the application.
 * Responsible for defining the routes and their corresponding components.
 */
const router = createBrowserRouter([
  {
    path: "/",
    children: [
      {
        path: "login",
        element: <LoginPage />,
      },
    ],
  },
]);

export default router;
