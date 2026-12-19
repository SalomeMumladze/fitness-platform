import type { RouteObject } from "react-router-dom";

import { PATHS } from "@/router/path";
import OnboardingPage from "../pages/OnboardingPage";

export const onboardingRoutes: RouteObject = {
  id: "onboarding-module",
  children: [
    {
      path: PATHS.APP.ONBOARDING,
      element: <OnboardingPage />,
    },
  ],
};
