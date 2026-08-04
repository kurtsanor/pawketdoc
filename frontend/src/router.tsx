import { createBrowserRouter } from "react-router-dom";
import { LoginPage, RegisterPage } from "./features/auth";
import { AuthLayout } from "./features/auth/layouts/auth-layout";
import MainLayout from "./shared/layouts/main-layout";
import { PetOverviewPage, PetsPage } from "./features/pet";
import { PetOwnerDashboardPage } from "./features/pet-owner";
import { UserProfilePage } from "./shared/pages/user-profile";
import PetLayout from "./features/pet/layouts/pet-layout";
import { PetProfilePage } from "./features/pet/pages/pet-profile";
import { PetRecordsPage } from "./features/record";
import { PetVaccinationsPage } from "./features/vaccination";
import { PetDocumentsPage } from "./features/document";
import { SharedPetRecordPage } from "./shared/pages/shared-pet-record";
import { RecordDetailPage } from "./features/record/pages/record-detail";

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
      {
        path: "profile",
        element: <UserProfilePage />,
      },
      {
        element: <PetLayout />,
        children: [
          {
            path: "pets/:petId",
            element: <PetProfilePage />,
          },
          {
            path: "pets/:petId/overview",
            element: <PetOverviewPage />,
          },
          {
            path: "pets/:petId/records",
            element: <PetRecordsPage />,
          },
          {
            path: "pets/:petId/vaccinations",
            element: <PetVaccinationsPage />,
          },
          {
            path: "pets/:petId/documents",
            element: <PetDocumentsPage />,
          },
          {
            path: "pets/:petId/records/:recordId",
            element: <RecordDetailPage />,
          },
        ],
      },
    ],
  },
  {
    path: "/share/:shareId",
    element: <SharedPetRecordPage />,
  },
]);

export default router;
