import type { ExerciseTrackingType } from "@/features/exercises/types/exercise.types";

export type { ExerciseTrackingType };

export type WorkoutSetType = "NORMAL" | "WARMUP" | "DROP" | "FAILURE";

export type WorkoutTrackingField =
  | "weight"
  | "reps"
  | "durationSeconds"
  | "distanceMeters";

export interface WorkoutSetValues {
  type: WorkoutSetType;
  weight: number | null;
  reps: number | null;
  maxReps: number | null;
  durationSeconds: number | null;
  distanceMeters: number | null;
}

export interface WorkoutSet extends WorkoutSetValues {
  id: string;
  sortOrder: number;
}

export interface WorkoutExerciseInfo {
  id: string;
  slug: string;
  name: string;
  isCustom: boolean;
  isAvailable: boolean;
  thumbnailUrl: string | null;
}

export interface WorkoutExercise {
  id: string;
  exerciseId: string;
  exercise: WorkoutExerciseInfo;
  trackingType: ExerciseTrackingType;
  sortOrder: number;
  restSeconds: number;
  notes: string | null;
  sets: WorkoutSet[];
}

export interface WorkoutSetPayload {
  sortOrder: number;
  type: WorkoutSetType;
  weight?: number;
  reps?: number;
  maxReps?: number;
  durationSeconds?: number;
  distanceMeters?: number;
}

export interface WorkoutExercisePayload {
  exerciseId: string;
  trackingType: ExerciseTrackingType;
  sortOrder: number;
  restSeconds: number;
  notes?: string;
  sets: WorkoutSetPayload[];
}
