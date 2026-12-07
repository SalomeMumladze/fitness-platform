import type { RouteObject } from "react-router-dom";

import { LoginPage } from "@/features/auth/pages/LoginPage";
import { RegisterPage } from "@/features/auth/pages/RegisterPage";
import { ForgotPasswordPage } from "@/features/auth/pages/ForgotPasswordPage";
import { ResetPasswordPage } from "@/features/auth/pages/ResetPasswordPage";
import { GuestGuard } from "../guards/GuestGuard";
import { guestLoader } from "../loaders/auth.loader";
import { PATHS } from "../path";
import { OAuthCallbackPage } from "@/features/auth/pages/OAuthCallbackPage";

export const authRoutes: RouteObject = {
  id: "auth-module",
  element: <GuestGuard />,
  loader: guestLoader,

  children: [
    {
      path: PATHS.AUTH.LOGIN,
      element: <LoginPage />,
    },
    {
      path: PATHS.AUTH.REGISTER,
      element: <RegisterPage />,
    },
    {
      path: PATHS.AUTH.FORGOT_PASSWORD,
      element: <ForgotPasswordPage />,
    },
    {
      path: PATHS.AUTH.RESET_PASSWORD,
      element: <ResetPasswordPage />,
    },
    {
      path: PATHS.AUTH.OAUTH_CALLBACK,
      element: <OAuthCallbackPage />,
    },
  ],
};
