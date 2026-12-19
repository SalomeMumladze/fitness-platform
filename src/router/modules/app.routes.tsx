import { Navigate, type RouteObject } from "react-router-dom";

import { AppLayout } from "@/layouts/AppLayout";

import { DashboardPage } from "@/features/dashboard/DashboardPage";
import OnboardingPage from "@/features/onboarding/pages/OnboardingPage";
import SettingsPage from "@/features/settings/pages/SettingsPage";
import ProfilePage from "@/features/profile/pages/ProfilePage";

import { ExercisesPage } from "@/features/exercises/pages/ExercisesPage";
import { ExerciseDetailsPage } from "@/features/exercises/pages/ExerciseDetailsPage";

import { AuthGuard } from "../guards/AuthGuard";
import { OnboardingGuard } from "../guards/OnboardingGuard";
import { OnboardingOnlyGuard } from "../guards/OnboardingOnlyGuard";
import { FoodLibraryPage } from "@/features/nutrition/pages/FoodLibraryPage";
import { FoodDetailsPage } from "@/features/nutrition/pages/FoodDetailsPage";
import { RoutinesPage } from "@/features/workouts/pages/RoutinesPage";
import { WorkoutBuilderPage } from "@/features/workouts/pages/WorkoutBuilderPage";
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
            {
              path: PATHS.APP.SETTINGS,
              element: <SettingsPage />,
            },
            {
              path: PATHS.APP.PROFILE,
              element: <ProfilePage />,
            },
            {
              path: PATHS.APP.EXERCISES,
              element: <ExercisesPage />,
            },
            {
              path: PATHS.APP.ROUTINES,
              element: <RoutinesPage />,
            },
            {
              path: PATHS.APP.ROUTINE_CREATE,
              element: <WorkoutBuilderPage />,
            },
            {
              path: PATHS.APP.ROUTINE_EDIT,
              element: <WorkoutBuilderPage />,
            },
            {
              path: PATHS.APP.EXERCISE_DETAILS,
              element: <ExerciseDetailsPage />,
            },
            {
              path: PATHS.APP.NUTRITION,
              element: <Navigate to={PATHS.APP.FOOD_LIBRARY} replace />,
            },
            {
              path: PATHS.APP.FOOD_LIBRARY,
              element: <FoodLibraryPage />,
            },
            {
              path: PATHS.APP.FOOD_DETAILS,
              element: <FoodDetailsPage />,
            },
          ],
        },
      ],
    },
  ],
};
