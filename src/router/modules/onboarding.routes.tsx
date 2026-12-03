import type { RouteObject } from "react-router-dom";
import { PATHS } from "../path";
import OnboardingPage from "@/features/onboarding/pages/OnboardingPage";

export const onboardingRoutes: RouteObject = {
  id: "onboarding-module",
  path: "/onboarding",

  children: [
    {
      path: PATHS.APP.ONBOARDING,
      element: <OnboardingPage />,
    },
  ],
};
