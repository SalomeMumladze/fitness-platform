import type { ExerciseTrackingType } from "../types/exercise.types";

import type {
  ExercisePersonalRecords,
  ExerciseProgressPoint,
} from "../types/exercise-analytics.types";

import type { AnalyticsChartMetric } from "@/components/analytics/analytics.types";

type ProgressMetricKey = Exclude<
  keyof ExerciseProgressPoint,
  "sessionId" | "date"
>;

export interface ExerciseChartMetric extends AnalyticsChartMetric {
  key: ProgressMetricKey;
  multiplier?: number;
}

export const TRACKING_TYPE_LABELS: Record<ExerciseTrackingType, string> = {
  WEIGHT_REPS: "Weight & reps",
  REPS: "Repetitions",
  DURATION: "Duration",
  DISTANCE_DURATION: "Distance & duration",
  WEIGHT_DURATION: "Weight & duration",
  WEIGHT_DISTANCE: "Weight & distance",
  ASSISTED_WEIGHT_REPS: "Assisted weight & reps",
  WEIGHTED_BODYWEIGHT: "Weighted bodyweight",
};

const METRICS = {
  weight: {
    key: "maxWeight",
    label: "Max weight",
    unit: "kg",
  },

  addedWeight: {
    key: "maxWeight",
    label: "Added weight",
    unit: "kg",
  },

  reps: {
    key: "maxReps",
    label: "Max reps",
    unit: "reps",
  },

  totalReps: {
    key: "totalReps",
    label: "Total reps",
    unit: "reps",
  },

  volume: {
    key: "totalVolume",
    label: "Volume",
    unit: "kg",
  },

  estimatedOneRepMax: {
    key: "estimatedOneRepMax",
    label: "Estimated 1RM",
    unit: "kg",
  },

  duration: {
    key: "maxDurationSeconds",
    label: "Max duration",
    unit: "s",
  },

  totalDuration: {
    key: "totalDurationSeconds",
    label: "Total duration",
    unit: "min",
    multiplier: 1 / 60,
  },

  distance: {
    key: "maxDistanceMeters",
    label: "Max distance",
    unit: "m",
  },

  totalDistance: {
    key: "totalDistanceMeters",
    label: "Total distance",
    unit: "km",
    multiplier: 1 / 1000,
  },

  assistance: {
    key: "minAssistanceWeight",
    label: "Min assistance",
    unit: "kg",
  },

  speed: {
    key: "maxSpeedMetersPerSecond",
    label: "Max speed",
    unit: "km/h",
    multiplier: 3.6,
  },

  sets: {
    key: "completedSetCount",
    label: "Completed sets",
  },
} satisfies Record<string, ExerciseChartMetric>;

export const EXERCISE_CHART_METRICS: Record<
  ExerciseTrackingType,
  ExerciseChartMetric[]
> = {
  WEIGHT_REPS: [
    METRICS.weight,
    METRICS.reps,
    METRICS.volume,
    METRICS.estimatedOneRepMax,
    METRICS.totalReps,
    METRICS.sets,
  ],

  REPS: [METRICS.reps, METRICS.totalReps, METRICS.sets],

  DURATION: [METRICS.duration, METRICS.totalDuration, METRICS.sets],

  DISTANCE_DURATION: [
    METRICS.totalDistance,
    METRICS.distance,
    METRICS.totalDuration,
    METRICS.duration,
    METRICS.speed,
    METRICS.sets,
  ],

  WEIGHT_DURATION: [
    METRICS.weight,
    METRICS.duration,
    METRICS.totalDuration,
    METRICS.sets,
  ],

  WEIGHT_DISTANCE: [
    METRICS.weight,
    METRICS.distance,
    METRICS.totalDistance,
    METRICS.sets,
  ],

  ASSISTED_WEIGHT_REPS: [
    METRICS.assistance,
    METRICS.reps,
    METRICS.totalReps,
    METRICS.sets,
  ],

  WEIGHTED_BODYWEIGHT: [
    METRICS.addedWeight,
    METRICS.reps,
    METRICS.volume,
    METRICS.totalReps,
    METRICS.sets,
  ],
};

interface PersonalRecordConfig {
  label: string;
  unit: string;
  multiplier?: number;
}

export const PERSONAL_RECORD_CONFIG: Record<
  keyof ExercisePersonalRecords,
  PersonalRecordConfig
> = {
  maxWeight: {
    label: "Heaviest weight",
    unit: "kg",
  },

  maxReps: {
    label: "Most repetitions",
    unit: "reps",
  },

  maxDurationSeconds: {
    label: "Longest duration",
    unit: "s",
  },

  maxDistanceMeters: {
    label: "Longest distance",
    unit: "m",
  },

  maxEstimatedOneRepMax: {
    label: "Estimated 1RM",
    unit: "kg",
  },

  maxSetVolume: {
    label: "Best set volume",
    unit: "kg",
  },

  minAssistanceWeight: {
    label: "Lowest assistance",
    unit: "kg",
  },

  maxSpeedMetersPerSecond: {
    label: "Highest speed",
    unit: "km/h",
    multiplier: 3.6,
  },
};
