import { createBrowserRouter, Navigate } from "react-router-dom";

import { LoginPage } from "@/features/auth/pages/LoginPage";
import { RegisterPage } from "@/features/auth/pages/RegisterPage";

import { protectedLoader, publicLoader } from "./loaders/auth.loader";
import { PublicRoute } from "./PublicRoute";
import { ProtectedRoute } from "./ProtectedRoute";

export const router = createBrowserRouter([
  {
    loader: publicLoader,
    element: <PublicRoute />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
    ],
  },
  {
    loader: protectedLoader,
    element: <ProtectedRoute />,
    children: [
      {
        path: "/dashboard",
        element: "sldij",
      },
    ],
  },
]);
