import type { RoutineFormValues, WorkoutRoutine } from "../types/routine.types";

export function mapRoutineToForm(routine: WorkoutRoutine): RoutineFormValues {
  return {
    name: routine.name,
    description: routine.description ?? "",

    exercises: routine.exercises.map((exercise) => ({
      ...exercise,

      exercise: {
        ...exercise.exercise,
      },

      sets: exercise.sets.map((set) => ({
        ...set,
      })),
    })),
  };
}
