import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

import { selectOnboardingCompleted } from "@/features/auth/store/auth.selector";

import { PATHS } from "../path";

export const OnboardingGuard = () => {
  const onboardingCompleted = useSelector(selectOnboardingCompleted);

  if (!onboardingCompleted) {
    return <Navigate to={PATHS.APP.ONBOARDING} replace />;
  }

  return <Outlet />;
};
