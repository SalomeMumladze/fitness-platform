import type { RoutineFormValues } from "../types/routine.types";
import type { WorkoutSetType } from "../types/workout.types";

export const DEFAULT_REST_SECONDS = 90;

export const DEFAULT_SET_COUNT = 3;

export const MAX_ROUTINE_EXERCISES = 50;

export const MAX_EXERCISE_SETS = 50;

export const WORKOUT_SET_TYPES = {
  NORMAL: {
    label: "Normal",
    shortLabel: "N",
  },
  WARMUP: {
    label: "Warm-up",
    shortLabel: "W",
  },
  DROP: {
    label: "Drop set",
    shortLabel: "D",
  },
  FAILURE: {
    label: "Failure",
    shortLabel: "F",
  },
} satisfies Record<
  WorkoutSetType,
  {
    label: string;
    shortLabel: string;
  }
>;

export const WORKOUT_SET_TYPE_OPTIONS = Object.entries(WORKOUT_SET_TYPES).map(
  ([value, config]) => ({
    value: value as WorkoutSetType,
    label: config.label,
  }),
);

export const REST_TIMER_OPTIONS = [
  { label: "Off", value: 0 },
  { label: "15 sec", value: 15 },
  { label: "30 sec", value: 30 },
  { label: "45 sec", value: 45 },
  { label: "1 min", value: 60 },
  { label: "1 min 30 sec", value: 90 },
  { label: "2 min", value: 120 },
  { label: "3 min", value: 180 },
  { label: "4 min", value: 240 },
  { label: "5 min", value: 300 },
];

export const INITIAL_ROUTINE_VALUES: RoutineFormValues = {
  name: "",
  description: "",
  exercises: [],
};
