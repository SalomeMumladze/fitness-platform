import type {
  ExerciseTrackingType,
} from "../types/workout.types";

import type {
  SessionSetValues,
} from "../types/session.types";

export type SessionField = keyof SessionSetValues;

export const SESSION_TRACKING_FIELDS = {
  WEIGHT_REPS: ["weight", "reps"],
  REPS: ["reps"],
  DURATION: ["durationSeconds"],
  DISTANCE_DURATION: ["distanceMeters", "durationSeconds"],
  WEIGHT_DURATION: ["weight", "durationSeconds"],
  WEIGHT_DISTANCE: ["weight", "distanceMeters"],
  ASSISTED_WEIGHT_REPS: ["weight", "reps"],
  WEIGHTED_BODYWEIGHT: ["weight", "reps"],
} as const satisfies Record<
  ExerciseTrackingType,
  readonly SessionField[]
>;

export const SESSION_FIELD_LABELS: Record<
  SessionField,
  string
> = {
  weight: "kg",
  reps: "Reps",
  durationSeconds: "Time (s)",
  distanceMeters: "km",
};