export type ExerciseScope = "SYSTEM" | "CUSTOM";

export type ExerciseVisibility = "ACTIVE" | "HIDDEN" | "ALL";

export interface ExerciseManagementTarget {
  id: string;
  isCustom: boolean;
  ownerId: string | null;
  isActive: boolean;
}

export interface ExercisePermissions {
  canEdit: boolean;
  canDelete: boolean;
  canHide: boolean;
  canRestore: boolean;
  canManageMedia: boolean;
}

export interface UpdateExerciseVisibilityParams {
  id: string;
  isActive: boolean;
}
