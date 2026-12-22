import type { RouteObject } from "react-router-dom";

import { PATHS } from "@/router/path";

import { PlannerRoute } from "./pages/PlannerRoute";

export const plannerRoutes: RouteObject = {
  id: "planner",

  children: [
    {
      path: PATHS.APP.PLANNER,
      element: <PlannerRoute />,
    },
  ],
};