import type { RouteObject } from "react-router-dom";

import { PATHS } from "@/router/path";
import ProfilePage from "../pages/ProfilePage";

export const profileRoutes: RouteObject = {
  id: "profile-module",
  children: [
    {
      path: PATHS.APP.PROFILE,
      element: <ProfilePage />,
    },
  ],
};
