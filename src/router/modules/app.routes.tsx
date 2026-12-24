import { NotificationsPage } from "@/features/notifications/pages/NotificationsPage";
import { NotificationSettingsPage } from "@/features/notifications/pages/NotificationSettingsPage";
import { Navigate, type RouteObject } from "react-router-dom";

import { AppLayout } from "@/layouts/AppLayout";

import { dashboardRoutes } from "@/features/dashboard/routes/dashboard.routes";
import { exercisesRoutes } from "@/features/exercises/routes/exercises.routes";
import { workoutsRoutes } from "@/features/workouts/routes/workouts.routes";
import { nutritionRoutes } from "@/features/nutrition/routes/nutrition.routes";
import { profileRoutes } from "@/features/profile/routes/profile.routes";
import { settingsRoutes } from "@/features/settings/routes/settings.routes";
import { onboardingRoutes } from "@/features/onboarding/routes/onboarding.routes";

import { AuthGuard } from "../guards/AuthGuard";
import { OnboardingGuard } from "../guards/OnboardingGuard";
import { OnboardingOnlyGuard } from "../guards/OnboardingOnlyGuard";

import { plannerRoutes } from "@/features/planner/planner.routes";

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
          path: PATHS.ROOT,
          element: <Navigate to={PATHS.APP.DASHBOARD} replace />,
        },

        {
          id: "onboarding-only",
          element: <OnboardingOnlyGuard />,
          children: [onboardingRoutes],
        },

        {
          id: "protected-features",
          element: <OnboardingGuard />,

          children: [
            dashboardRoutes,
            exercisesRoutes,
            workoutsRoutes,
            nutritionRoutes,
            profileRoutes,
            settingsRoutes,
            plannerRoutes,
            { path: "/notifications", element: <NotificationsPage /> },
            {
              path: "/notifications/settings",
              element: <NotificationSettingsPage />,
            },
          ],
        },
      ],
    },
  ],
};
