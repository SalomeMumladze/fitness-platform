import type { RouteObject } from "react-router-dom";

import { AppLayout } from "@/layouts/AppLayout";
import { DashboardPage } from "@/features/dashboard/DashboardPage";
import OnboardingPage from "@/features/onboarding/pages/OnboardingPage";

import { AuthGuard } from "../guards/AuthGuard";
import { OnboardingGuard } from "../guards/OnboardingGuard";
import { OnboardingOnlyGuard } from "../guards/OnboardingOnlyGuard";

import { authLoader } from "../loaders/auth.loader";
import { PATHS } from "../path";
import SettingsPage from "@/features/settings/pages/SettingsPage";
import { ExercisesPage } from "@/features/exercises/pages/ExercisesPage";
import { ExerciseDetailsPage } from "@/features/exercises/pages/ExerciseDetailsPage";

export const appRoutes: RouteObject = {
  id: "app-module",
  element: <AuthGuard />,
  loader: authLoader,

  children: [
    {
      element: <AppLayout />,
      children: [
        {
          element: <OnboardingOnlyGuard />,

          children: [
            {
              path: PATHS.APP.ONBOARDING,
              element: <OnboardingPage />,
            },
          ],
        },

        {
          element: <OnboardingGuard />,
          children: [
            {
              path: PATHS.APP.DASHBOARD,
              element: <DashboardPage />,
            },
          ],
        },

        {
          element: <OnboardingGuard />,
          children: [
            {
              path: PATHS.APP.SETTINGS,
              element: <SettingsPage />,
            },
          ],
        },

        {
          element: <OnboardingGuard />,
          children: [
            {
              path: PATHS.APP.EXERCISES,
              element: <ExercisesPage />,
            },
          ],
        },
        {
          element: <OnboardingGuard />,
          children: [
            {
              path: PATHS.APP.EXERCISE_DETAILS,
              element: <ExerciseDetailsPage />,
            },
          ],
        },
      ],
    },
  ],
};
