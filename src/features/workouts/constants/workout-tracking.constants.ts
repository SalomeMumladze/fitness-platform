import type {
  ExerciseTrackingType,
  WorkoutTrackingField,
} from "../types/workout.types";

export const WORKOUT_TRACKING_FIELDS = {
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
  readonly WorkoutTrackingField[]
>;

export const WORKOUT_TRACKING_FIELD_CONFIG = {
  weight: {
    label: "Weight",
    unit: "kg",
    min: 0,
    max: 99999.999,
    precision: 3,
    step: 0.5,
  },
  reps: {
    label: "Reps",
    unit: "",
    min: 1,
    max: 10000,
    precision: 0,
    step: 1,
  },
  durationSeconds: {
    label: "Duration",
    unit: "sec",
    min: 1,
    max: 86400,
    precision: 0,
    step: 5,
  },
  distanceMeters: {
    label: "Distance",
    unit: "m",
    min: 0.001,
    max: 999999999.999,
    precision: 3,
    step: 1,
  },
} satisfies Record<
  WorkoutTrackingField,
  {
    label: string;
    unit: string;
    min: number;
    max: number;
    precision: number;
    step: number;
  }
>;
