import type { RouteObject } from "react-router-dom";

import { AppLayout } from "@/layouts/AppLayout";
import { DashboardPage } from "@/features/dashboard/DashboardPage";
import OnboardingPage from "@/features/onboarding/pages/OnboardingPage";

import { AuthGuard } from "../guards/AuthGuard";
import { authLoader } from "../loaders/auth.loader";
import { PATHS } from "../path";

export const appRoutes: RouteObject = {
  id: "app-module",
  element: <AuthGuard />,
  loader: authLoader,

  children: [
    {
      element: <AppLayout />,
      children: [
        {
          path: PATHS.APP.DASHBOARD,
          element: <DashboardPage />,
        },
        {
          path: PATHS.APP.ONBOARDING,
          element: <OnboardingPage />,
        },
      ],
    },
  ],
};
