import type { RouteObject } from "react-router-dom";

import { PATHS } from "@/router/path";

import { RoutinesPage } from "../pages/RoutinesPage";
import { RoutineDetailsPage } from "../pages/RoutineDetailsPage";
import { WorkoutBuilderPage } from "../pages/WorkoutBuilderPage";

export const workoutsRoutes: RouteObject = {
  id: "workouts-module",
  children: [
    {
      path: PATHS.APP.ROUTINES,
      element: <RoutinesPage />,
    },
    {
      path: PATHS.APP.ROUTINE_CREATE,
      element: <WorkoutBuilderPage />,
    },
    {
      path: PATHS.APP.ROUTINE_DETAILS,
      element: <RoutineDetailsPage />,
    },
    {
      path: PATHS.APP.ROUTINE_EDIT,
      element: <WorkoutBuilderPage />,
    },
  ],
};
