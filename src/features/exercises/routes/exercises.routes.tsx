import type { RouteObject } from "react-router-dom";

import { PATHS } from "@/router/path";

import { ExercisesPage } from "../pages/ExercisesPage";
import { ExerciseDetailsPage } from "../pages/ExerciseDetailsPage";

export const exercisesRoutes: RouteObject = {
  id: "exercises-module",
  children: [
    {
      path: PATHS.APP.EXERCISES,
      element: <ExercisesPage />,
    },
    {
      path: PATHS.APP.EXERCISE_DETAILS,
      element: <ExerciseDetailsPage />,
    },
  ],
};
