import type { ExerciseTrackingType } from "../constants/exercise-tracking.constants";

import type {
  SessionSet,
  SessionSetValues,
} from "@/features/workouts/types/session.types";

const TRACKING_FIELDS = {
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
  readonly (keyof SessionSetValues)[]
>;

export function validateSessionSet(
  set: SessionSet,
  trackingType: ExerciseTrackingType,
): boolean {
  const fields = TRACKING_FIELDS[trackingType];

  return fields.every((field) => {
    const value = set[field];

    if (value === null || !Number.isFinite(value)) {
      return false;
    }

    switch (field) {
      case "weight":
        return value >= 0 && value <= 99999.999;

      case "reps":
        return Number.isInteger(value) && value >= 1 && value <= 10000;

      case "durationSeconds":
        return Number.isInteger(value) && value >= 1 && value <= 86400;

      case "distanceMeters":
        return value >= 0.001 && value <= 999999999.999;
    }
  });
}
