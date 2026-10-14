import { createBrowserRouter, Navigate } from "react-router-dom";
import {
  LoginPage,
  RegisterPage,
  SetupAccountPage,
  VerifyEmailPage,
} from "./features/auth";
import { AuthLayout } from "./features/auth/layouts/auth-layout";
import MainLayout from "./shared/layouts/main-layout";
import { PetsPage } from "./features/pet";
import { PetOwnerDashboardPage } from "./features/analytics";
import { UserProfilePage } from "./shared/pages/user-profile";
import PetLayout from "./features/pet/layouts/pet-layout";
import { PetOverviewPage } from "./features/pet";
import { ClinicalRecords, PetRecordsPage } from "./features/record";
import { PetDocumentsPage } from "./features/document";
import { PetAppointmentsPage } from "./features/appointment";
import { RecordDetailPage } from "./features/record/pages/record-detail";

import {
  AdminVerificationPage,
  UserManagementPage,
  VerificationDetailPage,
} from "./features/user";

import { SharedWithMePage } from "./features/sharing";
import { LGUDashboardPage } from "./features/analytics/pages/lgu-dashboard";
import { ProtectedRoute } from "./routes/protected-route";

import { queryClient } from "./lib/query-client";
import type { ApiResponse } from "./shared/types/api-response";
import type { Pet } from "./features/pet/types/pet.types";
import type { Record } from "./features/record/types/record.types";
import { getRecordById } from "./features/record/api/get-record";
import { findPetById } from "./features/pet/api/find-pet";
import { ShareLayout } from "./features/sharing/layouts/share-layout";
import { SharePetOverviewPage } from "./features/sharing/pages/share-pet-overview";
import { SharedPetRecordsPage } from "./features/sharing/pages/share-pet-records";
import { ShareRecordDetailPage } from "./features/sharing/pages/share-record-detail";
import { SharePetDocumentsPage } from "./features/sharing/pages/share-pet-documents";
import { getSharedPet } from "./features/sharing/api/get-shared-pet";
import { AuditLogsPage } from "./features/audit-log/pages/audit-logs";
import { VaccineManagementPage } from "./features/vaccines";
import { PrivacyPage, TermsPage } from "./shared/pages/legal-pages";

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
    path: "/terms",
    element: <TermsPage />,
  },
  {
    path: "/privacy",
    element: <PrivacyPage />,
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "login", element: <LoginPage /> },
      { path: "register", element: <RegisterPage /> },
      { path: "verify-email", element: <VerifyEmailPage /> },
      { path: "setup-account", element: <SetupAccountPage /> },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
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
                id: "pet-detail",
                loader: async ({ params }) => {
                  return queryClient.fetchQuery({
                    queryKey: ["pet", params.petId],
                    queryFn: () => findPetById(params.petId!),
                  });
                },
                handle: {
                  breadcrumb: (data: ApiResponse<Pet>) =>
                    data.data?.name || "Pet name",
                },
                children: [
                  {
                    index: true,
                    element: <PetOverviewPage isShared={false} />,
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
                        element: <RecordDetailPage dataId="record-detail" />,
                        id: "record-detail",
                        loader: async ({ params }) => {
                          return queryClient.fetchQuery({
                            queryKey: ["record", params.recordId],
                            queryFn: () => getRecordById(params.recordId!),
                          });
                        },
                        handle: {
                          breadcrumb: (data: ApiResponse<Record>) =>
                            data.data?.title || "Record title",
                        },
                      },
                    ],
                  },
                  {
                    path: "appointments",
                    element: <PetAppointmentsPage />,
                    handle: { breadcrumb: "Calendar" },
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
            path: "clinical-records",
            handle: { breadcrumb: "Clinical Records" },
            children: [
              {
                index: true,
                element: <ClinicalRecords />,
              },
              {
                path: ":recordId",
                element: <RecordDetailPage dataId="vet-record-detail" />,
                id: "vet-record-detail",
                loader: async ({ params }) => {
                  return queryClient.fetchQuery({
                    queryKey: ["record", params.recordId],
                    queryFn: () => getRecordById(params.recordId!),
                  });
                },
                handle: {
                  breadcrumb: (data: ApiResponse<Record>) =>
                    data.data?.title || "Record title",
                },
              },
            ],
          },
          {
            path: "account",
            element: <UserProfilePage />,
            handle: { breadcrumb: "Account" },
          },
          {
            path: "verifications",
            handle: { breadcrumb: "Verifications" },
            children: [
              {
                index: true,
                element: <AdminVerificationPage />,
              },
              {
                path: ":verificationId",
                element: <VerificationDetailPage />,
                handle: { breadcrumb: "Verification Detail" },
              },
            ],
          },
          {
            path: "users",
            element: <UserManagementPage />,
            handle: { breadcrumb: "Users" },
          },
          {
            path: "vaccines",
            element: <VaccineManagementPage />,
            handle: { breadcrumb: "Vaccines" },
          },
          {
            path: "audit-logs",
            element: <AuditLogsPage />,
            handle: { breadcrumb: "Audit Logs" },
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
                id: "shared-pet-detail",
                loader: async ({ params }) => {
                  return queryClient.fetchQuery({
                    queryKey: ["pet", params.petId],
                    queryFn: () => findPetById(params.petId!),
                  });
                },
                handle: {
                  breadcrumb: (data: ApiResponse<Pet>) =>
                    data.data?.name || "Pet name",
                },
                children: [
                  {
                    index: true,
                    element: <PetOverviewPage isShared={true} />,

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
                        element: (
                          <RecordDetailPage dataId="shared-record-detail" />
                        ),
                        id: "shared-record-detail",
                        loader: async ({ params }) => {
                          return queryClient.fetchQuery({
                            queryKey: ["record", params.recordId],
                            queryFn: () => getRecordById(params.recordId!),
                          });
                        },
                        handle: {
                          breadcrumb: (data: ApiResponse<Record>) =>
                            data.data?.title || "Record title",
                        },
                      },
                    ],
                  },
                  {
                    path: "appointments",
                    element: <PetAppointmentsPage />,
                    handle: { breadcrumb: "Calendar" },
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
    ],
  },

  {
    path: "/share/:token",
    element: <ShareLayout />,
    id: "shared-pet",
    loader: async ({ params }) => {
      return queryClient.fetchQuery({
        queryKey: ["sharedPet", params.token],
        queryFn: () => getSharedPet(params.token!),
      });
    },
    children: [
      {
        index: true,
        element: <SharePetOverviewPage />,
      },
      {
        path: "records",
        children: [
          {
            index: true,
            element: <SharedPetRecordsPage />,
          },
          {
            path: ":recordId",
            element: <ShareRecordDetailPage />,
          },
        ],
      },
      {
        path: "documents",
        element: <SharePetDocumentsPage />,
      },
    ],
  },
]);

export default router;
