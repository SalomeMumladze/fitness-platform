import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "@/app/hooks";
import { PATHS } from "@/router/path";

export const GuestGuard = () => {
  const { user, accessToken } = useAppSelector((state) => state.auth);

  const isAuthenticated = Boolean(user && accessToken);

  if (isAuthenticated) {
    return <Navigate to={PATHS.APP.DASHBOARD} replace />;
  }

  return <Outlet />;
};
