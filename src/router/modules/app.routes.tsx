import type { RouteObject } from "react-router-dom";
import { AuthGuard } from "../guards/AuthGuard";
import { authLoader } from "../loaders/auth.loader";
import { PATHS } from "../path";
import { DashboardPage } from "@/features/dashboard/DashboardPage";

export const appRoutes: RouteObject = {
  id: "app-module",

  element: <AuthGuard />,

  loader: authLoader,

  children: [
    {
      //   element: <AppLayout />,

      children: [
        {
          path: PATHS.APP.DASHBOARD,
          element: <DashboardPage />,
        },
      ],
    },
  ],
};
