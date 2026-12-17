import type {
  ExerciseManagementTarget,
  ExercisePermissions,
} from "../types/exercise-management.types";

interface ExercisePermissionUser {
  id: string;
  role: string;
}

export const getExercisePermissions = (
  exercise: ExerciseManagementTarget,
  user: ExercisePermissionUser | null | undefined,
): ExercisePermissions => {
  // Custom exercises are manageable only by their owner.
  // System exercises are manageable only by administrators.
  const canManage = Boolean(
    user &&
      (exercise.isCustom
        ? exercise.ownerId === user.id
        : exercise.ownerId === null && user.role === "ADMIN"),
  );

  return {
    canEdit: canManage,
    canDelete: canManage,
    canManageMedia: canManage,
    canHide: canManage && exercise.isActive,
    canRestore: canManage && !exercise.isActive,
  };
};