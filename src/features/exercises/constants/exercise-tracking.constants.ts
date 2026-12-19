export const EXERCISE_TRACKING_TYPES = [
  "WEIGHT_REPS",
  "REPS",
  "DURATION",
  "DISTANCE_DURATION",
  "WEIGHT_DURATION",
  "WEIGHT_DISTANCE",
  "ASSISTED_WEIGHT_REPS",
  "WEIGHTED_BODYWEIGHT",
] as const;

export type ExerciseTrackingType = (typeof EXERCISE_TRACKING_TYPES)[number];

export const EXERCISE_TRACKING_LABELS = {
  WEIGHT_REPS: "Weight & Reps",
  REPS: "Reps Only",
  DURATION: "Duration",
  DISTANCE_DURATION: "Distance & Duration",
  WEIGHT_DURATION: "Weight & Duration",
  WEIGHT_DISTANCE: "Weight & Distance",
  ASSISTED_WEIGHT_REPS: "Assisted Weight & Reps",
  WEIGHTED_BODYWEIGHT: "Weighted Bodyweight",
} satisfies Record<ExerciseTrackingType, string>;

export const EXERCISE_TRACKING_OPTIONS = EXERCISE_TRACKING_TYPES.map(
  (value) => ({
    value,
    label: EXERCISE_TRACKING_LABELS[value],
  }),
);
