import { createBrowserRouter, Navigate } from "react-router-dom";
import { LoginPage, RegisterPage } from "./features/auth";
import { AuthLayout } from "./features/auth/layouts/auth-layout";
import MainLayout from "./shared/layouts/main-layout";
import { PetsPage } from "./features/pet";
import { PetOwnerDashboardPage } from "./features/pet-owner";
import { UserProfilePage } from "./shared/pages/user-profile";
import PetLayout from "./features/pet/layouts/pet-layout";
import { PetOverviewPage } from "./features/pet";
import { PetRecordsPage } from "./features/record";
import { PetVaccinationsPage } from "./features/vaccination";
import { PetDocumentsPage } from "./features/document";
import { PetAppointmentsPage } from "./features/appointment";
import { SharedPetRecordPage } from "./shared/pages/shared-pet-record";
import { RecordDetailPage } from "./features/record/pages/record-detail";

import { AdminVerificationPage } from "./features/administration";
import { UserManagementPage } from "./features/administration/pages/user-management";
import { SharedWithMePage } from "./features/sharing";
import { LGUDashboardPage } from "./features/lgu/pages/lgu-dashboard";

/**
 * Creates a router for the application using React Router.
 * The router defines the routes and their corresponding components for the application.
 */
const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "login", element: <LoginPage /> },
      { path: "register", element: <RegisterPage /> },
    ],
  },
  {
    element: <MainLayout />,
    children: [
      {
        path: "pets",
        handle: { breadcrumb: "Pets" },
        children: [
          {
            index: true,
            element: <PetsPage />,
          },
          {
            path: ":petId",
            element: <PetLayout />,
            handle: { breadcrumb: "Mikado" },
            children: [
              {
                index: true,
                element: <PetOverviewPage />,
                handle: { breadcrumb: "Overview" },
              },
              {
                path: "records",
                handle: { breadcrumb: "Records" },
                children: [
                  {
                    index: true,
                    element: <PetRecordsPage />,
                  },
                  {
                    path: ":recordId",
                    handle: { breadcrumb: "Record Detail" },
                    element: <RecordDetailPage />,
                  },
                ],
              },
              {
                path: "appointments",
                element: <PetAppointmentsPage />,
                handle: { breadcrumb: "Appointments" },
              },
              {
                path: "documents",
                element: <PetDocumentsPage />,
                handle: { breadcrumb: "Documents" },
              },
            ],
          },
        ],
      },
      {
        path: "dashboard",
        element: <PetOwnerDashboardPage />,
        handle: { breadcrumb: "Dashboard" },
      },
      {
        path: "account",
        element: <UserProfilePage />,
        handle: { breadcrumb: "Account" },
      },
      {
        path: "verifications",
        element: <AdminVerificationPage />,
        handle: { breadcrumb: "Verifications" },
      },
      {
        path: "users",
        element: <UserManagementPage />,
        handle: { breadcrumb: "Users" },
      },
      {
        path: "lgu",
        handle: { breadcrumb: "LGU" },
        element: <LGUDashboardPage />,
      },
      {
        path: "/shared",
        handle: { breadcrumb: "Shared with me" },
        children: [
          {
            index: true,
            element: <SharedWithMePage />,
          },
          {
            path: ":petId",
            element: <PetLayout />,
            handle: { breadcrumb: "Mikado" },
            children: [
              {
                index: true,
                element: <PetOverviewPage />,
                handle: { breadcrumb: "Overview" },
              },
              {
                path: "records",
                handle: { breadcrumb: "Records" },
                children: [
                  {
                    index: true,
                    element: <PetRecordsPage />,
                  },
                  {
                    path: ":recordId",
                    handle: { breadcrumb: "Record Detail" },
                    element: <RecordDetailPage />,
                  },
                ],
              },
              {
                path: "vaccinations",
                element: <PetVaccinationsPage />,
                handle: { breadcrumb: "Vaccinations" },
              },
              {
                path: "appointments",
                element: <PetAppointmentsPage />,
                handle: { breadcrumb: "Appointments" },
              },
              {
                path: "documents",
                element: <PetDocumentsPage />,
                handle: { breadcrumb: "Documents" },
              },
            ],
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
