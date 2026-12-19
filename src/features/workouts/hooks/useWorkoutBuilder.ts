import { useMemo, useState } from "react";

import type { ExerciseListItem } from "@/features/exercises/types/exercise.types";

import {
  INITIAL_ROUTINE_VALUES,
  MAX_ROUTINE_EXERCISES,
  MAX_EXERCISE_SETS,
} from "../constants/workout.constants";
import { arrayMove } from "@dnd-kit/sortable";
import type { RoutineFormValues } from "../types/routine.types";

import type {
  ExerciseTrackingType,
  WorkoutExercise,
  WorkoutSetValues,
} from "../types/workout.types";

import { createWorkoutExercise } from "../utils/createWorkoutExercise";
import { createWorkoutSet } from "../utils/createWorkoutSet";
import { changeWorkoutTrackingType } from "../types/changeWorkoutTrackingType";
import { calculateWorkoutVolume } from "../utils/calculateWorkoutVolume";
import { mapWorkoutToPayload } from "../utils/mapWorkoutToPayload";

import { validateWorkout } from "../validation/validateWorkout";

export function useWorkoutBuilder(
  initialValues: RoutineFormValues = INITIAL_ROUTINE_VALUES,
) {
  const [values, setValues] = useState<RoutineFormValues>(initialValues);

  const reorderExercises = (activeId: string, overId: string) => {
    if (activeId === overId) return;

    setValues((previous) => {
      const oldIndex = previous.exercises.findIndex(
        ({ id }) => id === activeId,
      );

      const newIndex = previous.exercises.findIndex(({ id }) => id === overId);

      if (oldIndex === -1 || newIndex === -1) {
        return previous;
      }

      return {
        ...previous,
        exercises: arrayMove(previous.exercises, oldIndex, newIndex).map(
          (exercise, sortOrder) => ({
            ...exercise,
            sortOrder,
          }),
        ),
      };
    });
  };

  const setName = (name: string) => {
    setValues((previous) => ({
      ...previous,
      name,
    }));
  };

  const setDescription = (description: string) => {
    setValues((previous) => ({
      ...previous,
      description,
    }));
  };

  const updateExercise = (
    exerciseId: string,
    updater: (exercise: WorkoutExercise) => WorkoutExercise,
  ) => {
    setValues((previous) => ({
      ...previous,

      exercises: previous.exercises.map((exercise) =>
        exercise.id === exerciseId ? updater(exercise) : exercise,
      ),
    }));
  };

  const addExercises = (exercises: ExerciseListItem[]) => {
    setValues((previous) => {
      const remaining = MAX_ROUTINE_EXERCISES - previous.exercises.length;

      const added = exercises
        .filter((exercise) => exercise.isActive)
        .slice(0, remaining)
        .map((exercise, index) =>
          createWorkoutExercise(exercise, previous.exercises.length + index),
        );

      return {
        ...previous,
        exercises: [...previous.exercises, ...added],
      };
    });
  };

  const removeExercise = (exerciseId: string) => {
    setValues((previous) => ({
      ...previous,

      exercises: previous.exercises
        .filter((exercise) => exercise.id !== exerciseId)
        .map((exercise, sortOrder) => ({
          ...exercise,
          sortOrder,
        })),
    }));
  };

  const moveExercise = (exerciseId: string, direction: -1 | 1) => {
    setValues((previous) => {
      const exercises = [...previous.exercises];

      const from = exercises.findIndex(
        (exercise) => exercise.id === exerciseId,
      );

      const to = from + direction;

      if (from < 0 || to < 0 || to >= exercises.length) {
        return previous;
      }

      [exercises[from], exercises[to]] = [exercises[to], exercises[from]];

      return {
        ...previous,

        exercises: exercises.map((exercise, sortOrder) => ({
          ...exercise,
          sortOrder,
        })),
      };
    });
  };

  const setTrackingType = (
    exerciseId: string,
    trackingType: ExerciseTrackingType,
  ) => {
    updateExercise(exerciseId, (exercise) =>
      changeWorkoutTrackingType(exercise, trackingType),
    );
  };

  const setRestSeconds = (exerciseId: string, restSeconds: number) => {
    updateExercise(exerciseId, (exercise) => ({
      ...exercise,
      restSeconds,
    }));
  };

  const setNotes = (exerciseId: string, notes: string) => {
    updateExercise(exerciseId, (exercise) => ({
      ...exercise,
      notes,
    }));
  };

  const addSet = (exerciseId: string) => {
    updateExercise(exerciseId, (exercise) => {
      if (exercise.sets.length >= MAX_EXERCISE_SETS) {
        return exercise;
      }

      const previousSet = exercise.sets.at(-1);

      const set = createWorkoutSet(exercise.trackingType, exercise.sets.length);

      return {
        ...exercise,

        sets: [
          ...exercise.sets,
          previousSet
            ? {
                ...previousSet,
                id: set.id,
                sortOrder: set.sortOrder,
                type: "NORMAL",
              }
            : set,
        ],
      };
    });
  };

  const updateSet = (
    exerciseId: string,
    setId: string,
    changes: Partial<WorkoutSetValues>,
  ) => {
    updateExercise(exerciseId, (exercise) => ({
      ...exercise,

      sets: exercise.sets.map((set) =>
        set.id === setId ? { ...set, ...changes } : set,
      ),
    }));
  };

  const removeSet = (exerciseId: string, setId: string) => {
    updateExercise(exerciseId, (exercise) => {
      if (exercise.sets.length <= 1) {
        return exercise;
      }

      return {
        ...exercise,

        sets: exercise.sets
          .filter((set) => set.id !== setId)
          .map((set, sortOrder) => ({
            ...set,
            sortOrder,
          })),
      };
    });
  };

  const duplicateSet = (exerciseId: string, setId: string) => {
    updateExercise(exerciseId, (exercise) => {
      if (exercise.sets.length >= MAX_EXERCISE_SETS) {
        return exercise;
      }

      const index = exercise.sets.findIndex((set) => set.id === setId);

      if (index === -1) {
        return exercise;
      }

      const sets = [...exercise.sets];

      sets.splice(index + 1, 0, {
        ...sets[index],
        id: crypto.randomUUID(),
      });

      return {
        ...exercise,

        sets: sets.map((set, sortOrder) => ({
          ...set,
          sortOrder,
        })),
      };
    });
  };

  const summary = useMemo(
    () => ({
      exerciseCount: values.exercises.length,

      setCount: values.exercises.reduce(
        (total, exercise) => total + exercise.sets.length,
        0,
      ),

      volume: calculateWorkoutVolume(values.exercises),
    }),
    [values.exercises],
  );

  const validationError = useMemo(() => validateWorkout(values), [values]);

  const isDirty = useMemo(
    () => JSON.stringify(values) !== JSON.stringify(initialValues),
    [values, initialValues],
  );

  const getPayload = () => mapWorkoutToPayload(values);

  const reset = () => setValues(initialValues);

  return {
    values,
    summary,
    validationError,
    isDirty,
    isValid: validationError === null,

    setName,
    setDescription,

    addExercises,
    removeExercise,
    moveExercise,

    setTrackingType,
    setRestSeconds,
    setNotes,

    addSet,
    updateSet,
    removeSet,
    duplicateSet,

    getPayload,
    reset,

    reorderExercises,
  };
}

export type WorkoutBuilderState = ReturnType<typeof useWorkoutBuilder>;
