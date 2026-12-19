import type { RouteObject } from "react-router-dom";

import { PATHS } from "@/router/path";
import SettingsPage from "../pages/SettingsPage";

export const settingsRoutes: RouteObject = {
  id: "settings-module",
  children: [
    {
      path: PATHS.APP.SETTINGS,
      element: <SettingsPage />,
    },
  ],
};
