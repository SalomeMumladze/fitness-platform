import type { Language } from "@/features/language/types/language.types";

import type { ExerciseTrackingType, WorkoutSetType } from "./workout.types";

export type WorkoutSessionStatus = "IN_PROGRESS" | "COMPLETED" | "CANCELLED";

export interface SessionSetValues {
  weight: number | null;
  reps: number | null;
  durationSeconds: number | null;
  distanceMeters: number | null;
}

export interface SessionSet extends SessionSetValues {
  id: string;
  sortOrder: number;
  type: WorkoutSetType;

  plannedWeight: number | null;
  plannedReps: number | null;
  plannedMaxReps: number | null;
  plannedDurationSeconds: number | null;
  plannedDistanceMeters: number | null;

  isCompleted: boolean;
  completedAt: string | null;
}

export interface SessionExercise {
  id: string;
  exerciseId: string | null;
  exerciseName: string;
  exerciseSlug: string;

  trackingType: ExerciseTrackingType;
  sortOrder: number;
  restSeconds: number;
  notes: string | null;

  sets: SessionSet[];
}

export interface WorkoutSession {
  id: string;

  routineId: string | null;
  routineName: string | null;

  name: string;
  notes: string | null;

  status: WorkoutSessionStatus;

  startedAt: string;
  completedAt: string | null;
  cancelledAt: string | null;

  durationSeconds: number | null;

  exerciseCount: number;
  setCount: number;
  completedSetCount: number;

  exercises: SessionExercise[];
  plannerTaskId: string | null;

  createdAt: string;
  updatedAt: string;
}

export interface StartSessionPayload {
  routineId?: string;
  plannerTaskId?: string;
  name?: string;
}

export interface SessionSetPayload extends SessionSetValues {
  id: string;
  sortOrder: number;
  type: WorkoutSetType;
  isCompleted: boolean;
}

export interface SessionExercisePayload {
  id: string;
  exerciseId: string | null;
  trackingType: ExerciseTrackingType;
  sortOrder: number;
  restSeconds: number;
  notes: string | null;
  sets: SessionSetPayload[];
}

export interface UpdateSessionPayload {
  updatedAt: string;
  name: string;
  notes: string | null;
  exercises: SessionExercisePayload[];
}

export interface UpdateSessionHistoryPayload extends UpdateSessionPayload {
  durationSeconds?: number;
}

export interface StartSessionParams {
  data: StartSessionPayload;
  language: Language;
}

export interface UpdateSessionParams {
  id: string;
  language: Language;
  data: UpdateSessionPayload;
}

export interface UpdateSessionHistoryParams {
  id: string;
  language: Language;
  data: UpdateSessionHistoryPayload;
}

export interface SessionVersionParams {
  id: string;
  updatedAt: string;
}

export interface SessionHistoryExercise {
  id: string;
  exerciseId: string | null;
  name: string;
  slug: string;
  trackingType: ExerciseTrackingType;
  completedSetCount: number;
}

export interface SessionHistoryItem {
  id: string;

  routineId: string | null;
  routineName: string | null;

  name: string;
  notes: string | null;

  status: "COMPLETED";

  startedAt: string;
  completedAt: string;
  durationSeconds: number | null;

  exerciseCount: number;
  setCount: number;
  completedSetCount: number;

  totalReps: number;
  totalVolume: number;
  totalDistanceMeters: number;
  totalExerciseDurationSeconds: number;

  exercises: SessionHistoryExercise[];

  createdAt: string;
  updatedAt: string;
}

export interface SessionHistoryParams {
  page?: number;
  limit?: number;
  search?: string;
  routineId?: string;
  exerciseId?: string;
  from?: string;
  to?: string;
}

export interface SessionHistoryResponse {
  items: SessionHistoryItem[];

  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

export interface DeleteSessionResponse {
  id: string;
  deleted: boolean;
}
