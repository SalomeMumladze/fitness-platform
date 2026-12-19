import { WORKOUT_TRACKING_FIELDS } from "../constants/workout-tracking.constants";

import type {
  CreateRoutinePayload,
  RoutineFormValues,
} from "../types/routine.types";

import type {
  WorkoutSetPayload,
  WorkoutTrackingField,
} from "../types/workout.types";

export function mapWorkoutToPayload(
  values: RoutineFormValues,
): CreateRoutinePayload {
  return {
    name: values.name.trim(),
    description: values.description.trim(),

    exercises: values.exercises.map((exercise, exerciseIndex) => {
      const fields: readonly WorkoutTrackingField[] =
        WORKOUT_TRACKING_FIELDS[exercise.trackingType];

      return {
        exerciseId: exercise.exerciseId,
        trackingType: exercise.trackingType,
        sortOrder: exerciseIndex,
        restSeconds: exercise.restSeconds,
        notes: exercise.notes?.trim() || undefined,

        sets: exercise.sets.map((set, setIndex) => {
          const payload: WorkoutSetPayload = {
            sortOrder: setIndex,
            type: set.type,
          };

          for (const field of fields) {
            const value = set[field];

            if (value !== null) {
              payload[field] = value;
            }
          }

          if (fields.includes("reps") && set.maxReps !== null) {
            payload.maxReps = set.maxReps;
          }

          return payload;
        }),
      };
    }),
  };
}
