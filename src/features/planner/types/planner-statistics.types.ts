import type { PlannerDateRange } from "./planner.types";
export interface PlannerStatisticsCounters {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
  skipped: number;
  missed: number;
  explicitRestDays: number;
  estimatedDurationMinutes: number;
  actualDurationSeconds: number;
  completedSessions: number;
}
export interface PlannerDailyStatistics extends PlannerStatisticsCounters {
  date: string;
  completionRate: number;
  heatmapLevel: number;
}
export interface PlannerPeriodStatistics extends PlannerStatisticsCounters {
  period: string;
  completionRate: number;
  trainingDays: number;
  completedTrainingDays: number;
}
export interface PlannerRoutineStatistics {
  routineId: string | null;
  name: string;
  total: number;
  completed: number;
  skipped: number;
  missed: number;
  estimatedDurationMinutes: number;
  actualDurationSeconds: number;
  completionRate: number;
}
export interface PlannerHeatmapItem {
  date: string;
  count: number;
  durationSeconds: number;
  level: number;
}
export interface PlannerWeekdayStatistics {
  weekday: number;
  total: number;
  completed: number;
  missed: number;
  durationSeconds: number;
}
export interface PlannerStatistics
  extends PlannerDateRange, PlannerStatisticsCounters {
  timezone: string;
  trainingDays: number;
  restDays: number;
  emptyDays: number;
  completedTrainingDays: number;
  upcoming: number;
  completionRate: number;
  elapsedCompletionRate: number;
  totalDurationSeconds: number;
  averageWorkoutDurationSeconds: number;
  averageWorkoutsPerWeek: number;
  currentStreak: number;
  longestStreak: number;
  bestDay: PlannerDailyStatistics | null;
  daily: PlannerDailyStatistics[];
  weekly: PlannerPeriodStatistics[];
  monthly: PlannerPeriodStatistics[];
  weekdays: PlannerWeekdayStatistics[];
  routines: PlannerRoutineStatistics[];
  heatmap: PlannerHeatmapItem[];
}
export interface PlannerMuscleIdentity {
  muscleId: string;
  slug: string;
  parentId: string | null;
  name: string;
  translations: { language: string; name: string }[];
  lastTrainedAt: string | null;
}
export interface PlannerMuscleLoadItem extends PlannerMuscleIdentity {
  plannedPrimarySets: number;
  plannedSecondarySets: number;
  completedPrimarySets: number;
  completedSecondarySets: number;
  exerciseCount: number;
  plannedLoad: number;
  completedLoad: number;
  plannedIntensity: number;
  completedIntensity: number;
}
export interface PlannerMuscleLoad extends PlannerDateRange {
  timezone: string;
  totalMuscles: number;
  plannedMuscles: number;
  trainedMuscles: number;
  items: PlannerMuscleLoadItem[];
}
export interface PlannerReadinessPayload {
  date: string;
  energy: number;
  sleepQuality: number;
  soreness: number;
  stress: number;
  sleepHours?: number | null;
  notes?: string | null;
}
export interface PlannerReadiness extends PlannerReadinessPayload {
  id: string;
  score: number;
  level: "LOW" | "MODERATE" | "HIGH";
  createdAt: string;
  updatedAt: string;
}
export interface PlannerReadinessList extends PlannerDateRange {
  total: number;
  averageScore: number;
  items: PlannerReadiness[];
}
export interface PlannerRecoveryItem extends PlannerMuscleIdentity {
  hoursSinceTraining: number | null;
  estimatedRecoveryPercent: number | null;
  status: "UNKNOWN" | "RECOVERING" | "ESTIMATED_READY";
}
export interface PlannerRecovery {
  generatedAt: string;
  model: "TIME_BASED_ESTIMATE";
  recoveryWindowHours: number;
  historyWindowDays: number;
  isEstimate: boolean;
  readiness: PlannerReadiness | null;
  summary: {
    totalMuscles: number;
    recovering: number;
    estimatedReady: number;
    unknown: number;
  };
  items: PlannerRecoveryItem[];
}
