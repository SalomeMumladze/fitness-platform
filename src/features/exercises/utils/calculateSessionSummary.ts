import type { SessionExercise } from "@/features/workouts/types/session.types";

export function calculateSessionSummary(exercises: SessionExercise[]) {
  let setCount = 0;
  let completedSetCount = 0;
  let completedExerciseCount = 0;

  let totalVolume = 0;
  let totalReps = 0;
  let totalDistanceMeters = 0;
  let totalExerciseDurationSeconds = 0;

  for (const exercise of exercises) {
    const completedSets = exercise.sets.filter((set) => set.isCompleted);

    setCount += exercise.sets.length;
    completedSetCount += completedSets.length;

    if (completedSets.length) {
      completedExerciseCount++;
    }

    for (const set of completedSets) {
      totalReps += set.reps ?? 0;

      totalDistanceMeters += set.distanceMeters ?? 0;

      totalExerciseDurationSeconds += set.durationSeconds ?? 0;

      if (
        exercise.trackingType === "WEIGHT_REPS" ||
        exercise.trackingType === "WEIGHTED_BODYWEIGHT"
      ) {
        totalVolume += (set.weight ?? 0) * (set.reps ?? 0);
      }
    }
  }

  return {
    exerciseCount: exercises.length,
    completedExerciseCount,

    setCount,
    completedSetCount,

    totalReps,
    totalVolume: Number(totalVolume.toFixed(3)),

    totalDistanceMeters: Number(totalDistanceMeters.toFixed(3)),

    totalExerciseDurationSeconds,

    progress: setCount ? Math.round((completedSetCount / setCount) * 100) : 0,
  };
}
