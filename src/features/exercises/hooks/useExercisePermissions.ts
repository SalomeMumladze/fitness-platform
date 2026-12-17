import { useSelector } from "react-redux";

import type { AuthState } from "@/features/auth/types/auth.types";

import type {
  ExerciseManagementTarget,
} from "../types/exercise-management.types";

import { getExercisePermissions } from "../utils/getExercisePermissions";

export const useExercisePermissions = (
  exercise?: ExerciseManagementTarget,
) => {
  const user = useSelector(
    (state: { auth: AuthState }) => state.auth.user,
  );

  const isAdmin = user?.role === "ADMIN";

  return {
    isAdmin,
    canCreateSystem: isAdmin,
    canCreateCustom: Boolean(user),

    permissions: exercise
      ? getExercisePermissions(exercise, user)
      : null,
  };
};