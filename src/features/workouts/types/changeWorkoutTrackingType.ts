import { WORKOUT_TRACKING_FIELDS } from "../constants/workout-tracking.constants";

import type {
  ExerciseTrackingType,
  WorkoutExercise,
  WorkoutTrackingField,
} from "../types/workout.types";

import { createWorkoutSet } from "../utils/createWorkoutSet";

export function changeWorkoutTrackingType(
  exercise: WorkoutExercise,
  trackingType: ExerciseTrackingType,
): WorkoutExercise {
  if (exercise.trackingType === trackingType) {
    return exercise;
  }

  const fields: readonly WorkoutTrackingField[] =
    WORKOUT_TRACKING_FIELDS[trackingType];

  const previousFields: readonly WorkoutTrackingField[] =
    WORKOUT_TRACKING_FIELDS[exercise.trackingType];

  const weightMeaningChanged =
    exercise.trackingType === "ASSISTED_WEIGHT_REPS" ||
    trackingType === "ASSISTED_WEIGHT_REPS";

  return {
    ...exercise,
    trackingType,

    sets: exercise.sets.map((set) => {
      const next = createWorkoutSet(trackingType, set.sortOrder);

      for (const field of fields) {
        if (
          previousFields.includes(field) &&
          !(field === "weight" && weightMeaningChanged)
        ) {
          next[field] = set[field];
        }
      }

      return {
        ...next,
        id: set.id,
        type: set.type,
        maxReps: fields.includes("reps") ? set.maxReps : null,
      };
    }),
  };
}
