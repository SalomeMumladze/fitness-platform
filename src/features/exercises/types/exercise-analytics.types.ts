import type { ExerciseTrackingType } from "./exercise.types";

import type { WorkoutSetType } from "@/features/workouts/types/workout.types";

export interface ExercisePersonalRecord {
  value: number;
  setId: string;
  sessionId: string;
  achievedAt: string;
}

export interface ExercisePersonalRecords {
  maxWeight: ExercisePersonalRecord | null;
  maxReps: ExercisePersonalRecord | null;
  maxDurationSeconds: ExercisePersonalRecord | null;
  maxDistanceMeters: ExercisePersonalRecord | null;
  maxEstimatedOneRepMax: ExercisePersonalRecord | null;
  maxSetVolume: ExercisePersonalRecord | null;
  minAssistanceWeight: ExercisePersonalRecord | null;
  maxSpeedMetersPerSecond: ExercisePersonalRecord | null;
}

export interface ExerciseStatistics {
  trackingType: ExerciseTrackingType;

  totalWorkouts: number;
  totalSets: number;

  totalReps: number | null;
  totalVolume: number | null;
  totalDurationSeconds: number | null;
  totalDistanceMeters: number | null;

  firstPerformedAt: string | null;
  lastPerformedAt: string | null;

  personalRecords: ExercisePersonalRecords;
}

export interface ExerciseStatisticsResponse {
  exerciseId: string;
  totalWorkouts: number;
  totalSets: number;
  items: ExerciseStatistics[];
}

export interface ExerciseProgressPoint {
  sessionId: string;
  date: string;

  completedSetCount: number;

  maxWeight: number | null;
  maxReps: number | null;
  totalReps: number | null;
  totalVolume: number | null;

  maxDurationSeconds: number | null;
  totalDurationSeconds: number | null;

  maxDistanceMeters: number | null;
  totalDistanceMeters: number | null;

  estimatedOneRepMax: number | null;
  minAssistanceWeight: number | null;
  maxSpeedMetersPerSecond: number | null;
}

export interface ExerciseProgressGroup {
  trackingType: ExerciseTrackingType;
  points: ExerciseProgressPoint[];
}

export interface ExerciseProgressResponse {
  exerciseId: string;
  from: string;
  to: string;
  items: ExerciseProgressGroup[];
}

export interface ExerciseAnalyticsParams {
  exerciseId: string;
  trackingType?: ExerciseTrackingType;
  from?: string;
  to?: string;
}

export interface ExerciseHistoryParams extends ExerciseAnalyticsParams {
  page?: number;
  limit?: number;
}

export interface ExerciseHistorySet {
  id: string;
  sortOrder: number;
  type: WorkoutSetType;

  weight: number | null;
  reps: number | null;
  durationSeconds: number | null;
  distanceMeters: number | null;

  completedAt: string | null;
}

export interface ExerciseHistorySession {
  id: string;
  name: string;
  routineId: string | null;
  routineName: string | null;

  startedAt: string;
  completedAt: string | null;
  durationSeconds: number | null;
}

export interface ExerciseHistoryItem {
  id: string;
  exerciseId: string;
  exerciseName: string;
  exerciseSlug: string;

  trackingType: ExerciseTrackingType;
  sortOrder: number;
  notes: string | null;
  restSeconds: number;

  session: ExerciseHistorySession;

  completedSetCount: number;
  totalReps: number;
  totalVolume: number | null;

  sets: ExerciseHistorySet[];
}

export interface ExerciseHistoryResponse {
  items: ExerciseHistoryItem[];

  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

export interface ExerciseRoutineSet {
  id: string;
  sortOrder: number;
  type: WorkoutSetType;

  weight: number | null;
  reps: number | null;
  maxReps: number | null;
  durationSeconds: number | null;
  distanceMeters: number | null;
}

export interface ExerciseRoutineOccurrence {
  id: string;
  trackingType: ExerciseTrackingType;
  sortOrder: number;
  restSeconds: number;
  notes: string | null;

  sets: ExerciseRoutineSet[];
}

export interface ExerciseRoutineItem {
  id: string;
  name: string;
  description: string | null;

  createdAt: string;
  updatedAt: string;

  occurrenceCount: number;
  setCount: number;

  exercises: ExerciseRoutineOccurrence[];
}

export interface ExerciseRoutinesResponse {
  total: number;
  items: ExerciseRoutineItem[];
}
