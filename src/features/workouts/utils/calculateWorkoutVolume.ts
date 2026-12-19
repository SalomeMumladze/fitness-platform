import type { WorkoutExercise } from "../types/workout.types";

export function calculateWorkoutVolume(exercises: WorkoutExercise[]): number {
  return exercises.reduce((total, exercise) => {
    if (
      exercise.trackingType !== "WEIGHT_REPS" &&
      exercise.trackingType !== "WEIGHTED_BODYWEIGHT"
    ) {
      return total;
    }

    return (
      total +
      exercise.sets.reduce((volume, set) => {
        return volume + (set.weight ?? 0) * (set.reps ?? 0);
      }, 0)
    );
  }, 0);
}
