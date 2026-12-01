import { Navigate } from "react-router-dom";
import type { RouteObject } from "react-router-dom";

import { authRoutes } from "./modules/auth.routes";
import { appRoutes } from "./modules/app.routes";
import { guestRoutes } from "./modules/guest.routes";
import { PATHS } from "./path";

export const rootRoutes: RouteObject[] = [
  {
    path: PATHS.ROOT,
    element: <Navigate to={PATHS.APP.DASHBOARD} replace />,
  },

  authRoutes,

  appRoutes,

  ...guestRoutes,

  {
    path: "*",
    element: <Navigate to={PATHS.ROOT} replace />,
  },
];
