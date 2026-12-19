import type { RouteObject } from "react-router-dom";

import { PATHS } from "@/router/path";
import { DashboardPage } from "../DashboardPage";

export const dashboardRoutes: RouteObject = {
  id: "dashboard-module",
  children: [
    {
      path: PATHS.APP.DASHBOARD,
      element: <DashboardPage />,
    },
  ],
};
