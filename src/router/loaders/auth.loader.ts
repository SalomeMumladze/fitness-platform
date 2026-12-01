import { redirect } from "react-router-dom";
import { restoreSession } from
  "@/features/auth/services/authSession";

export const protectedLoader = async () =>
  (await restoreSession()) ? null : redirect("/login");

export const publicLoader = async () =>
  (await restoreSession()) ? redirect("/dashboard") : null;