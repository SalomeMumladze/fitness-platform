import { redirect } from "react-router-dom";
import { restoreSession } from "@/features/auth/services/authSession";
import { PATHS } from "@/router/path";

export const authLoader = async () => {
  const isAuthenticated = await restoreSession();

  if (!isAuthenticated) {
    return redirect(PATHS.AUTH.LOGIN);
  }

  return null;
};

export const guestLoader = async () => {
  const isAuthenticated = await restoreSession();

  if (isAuthenticated) {
    return redirect(PATHS.APP.DASHBOARD);
  }

  return null;
};
