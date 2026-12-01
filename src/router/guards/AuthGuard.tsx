import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "@/app/hooks";
import { PATHS } from "@/router/path";

export const AuthGuard = () => {
  const { user, accessToken } = useAppSelector((state) => state.auth);

  const isAuthenticated = Boolean(user && accessToken);

  if (!isAuthenticated) {
    return <Navigate to={PATHS.AUTH.LOGIN} replace />;
  }

  return <Outlet />;
};
