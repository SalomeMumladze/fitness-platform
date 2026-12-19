import { WORKOUT_TRACKING_FIELDS } from "../constants/workout-tracking.constants";

import type { ExerciseTrackingType, WorkoutSet } from "../types/workout.types";

export function createWorkoutSet(
  trackingType: ExerciseTrackingType,
  sortOrder = 0,
): WorkoutSet {
  const fields: readonly string[] = WORKOUT_TRACKING_FIELDS[trackingType];

  return {
    id: crypto.randomUUID(),
    sortOrder,
    type: "NORMAL",

    weight: fields.includes("weight") ? 0 : null,
    reps: fields.includes("reps") ? 12 : null,

    maxReps: null,
    durationSeconds: fields.includes("durationSeconds")
      ? trackingType === "DISTANCE_DURATION"
        ? 600
        : 30
      : null,

    distanceMeters: fields.includes("distanceMeters") ? 1000 : null,
  };
}
