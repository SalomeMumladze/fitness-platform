import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

import { selectOnboardingCompleted } from "@/features/auth/store/auth.selector";

import { PATHS } from "../path";

export const OnboardingOnlyGuard = () => {
  const onboardingCompleted = useSelector(selectOnboardingCompleted);
  console.log(onboardingCompleted);
  if (onboardingCompleted) {
    return <Navigate to={PATHS.APP.DASHBOARD} replace />;
  }

  return <Outlet />;
};
