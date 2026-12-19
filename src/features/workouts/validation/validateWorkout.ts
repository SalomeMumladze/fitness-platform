import {
  MAX_ROUTINE_EXERCISES,
  MAX_EXERCISE_SETS,
} from "../constants/workout.constants";

import {
  WORKOUT_TRACKING_FIELDS,
  WORKOUT_TRACKING_FIELD_CONFIG,
} from "../constants/workout-tracking.constants";

import type { RoutineFormValues } from "../types/routine.types";

export function validateWorkout(values: RoutineFormValues): string | null {
  const name = values.name.trim();

  if (!name) {
    return "Routine name is required.";
  }

  if (name.length > 100) {
    return "Routine name cannot exceed 100 characters.";
  }

  if (values.description.length > 2000) {
    return "Description cannot exceed 2000 characters.";
  }

  if (!values.exercises.length) {
    return "Add at least one exercise.";
  }

  if (values.exercises.length > MAX_ROUTINE_EXERCISES) {
    return `Maximum ${MAX_ROUTINE_EXERCISES} exercises allowed.`;
  }

  for (const exercise of values.exercises) {
    const name = exercise.exercise.name;
    const fields = WORKOUT_TRACKING_FIELDS[exercise.trackingType];

    if (!exercise.exercise.isAvailable) {
      return `${name} is no longer available.`;
    }

    if (
      !Number.isInteger(exercise.restSeconds) ||
      exercise.restSeconds < 0 ||
      exercise.restSeconds > 3600
    ) {
      return `${name}: invalid rest time.`;
    }

    if ((exercise.notes?.length ?? 0) > 1000) {
      return `${name}: notes cannot exceed 1000 characters.`;
    }

    if (!exercise.sets.length) {
      return `${name}: add at least one set.`;
    }

    if (exercise.sets.length > MAX_EXERCISE_SETS) {
      return `${name}: maximum ${MAX_EXERCISE_SETS} sets allowed.`;
    }

    for (const [index, set] of exercise.sets.entries()) {
      const context = `${name}, set ${index + 1}`;

      for (const field of fields) {
        const value = set[field];
        const config = WORKOUT_TRACKING_FIELD_CONFIG[field];

        if (value === null || !Number.isFinite(value)) {
          return `${context}: ${config.label} is required.`;
        }

        if (value < config.min || value > config.max) {
          return `${context}: invalid ${config.label.toLowerCase()}.`;
        }

        if (config.precision === 0 && !Number.isInteger(value)) {
          return `${context}: ${config.label} must be an integer.`;
        }

        if (
          config.precision === 3 &&
          Math.abs(value * 1000 - Math.round(value * 1000)) > 0.00001
        ) {
          return `${context}: maximum 3 decimal places allowed.`;
        }
      }

      if (set.maxReps !== null) {
        if (
          set.reps === null ||
          !Number.isInteger(set.maxReps) ||
          set.maxReps < set.reps ||
          set.maxReps > 10000
        ) {
          return `${context}: invalid rep range.`;
        }
      }
    }
  }

  return null;
}
