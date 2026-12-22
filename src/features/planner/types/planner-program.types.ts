import type {
  PlannerTask,
  PlannerTaskType,
  PlannerWeekday,
} from "./planner.types";
export type TrainingProgramStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";
export type TrainingProgramDifficulty =
  | "BEGINNER"
  | "INTERMEDIATE"
  | "ADVANCED";
export type TrainingEnrollmentStatus =
  | "ACTIVE"
  | "PAUSED"
  | "COMPLETED"
  | "CANCELLED";
export interface TrainingProgramPhasePayload {
  name: string;
  description?: string | null;
  startWeek: number;
  endWeek: number;
  isDeload?: boolean;
}
export interface TrainingProgramWorkoutPayload {
  type: PlannerTaskType;
  routineId?: string | null;
  title?: string;
  description?: string | null;
  weekNumber: number;
  weekday: PlannerWeekday;
  sortOrder?: number;
  scheduledTime?: string | null;
  estimatedDurationMinutes?: number | null;
  reminderMinutes?: number[];
}
export interface SaveTrainingProgramPayload {
  name: string;
  description?: string | null;
  difficulty?: TrainingProgramDifficulty;
  goal?: string | null;
  durationWeeks: number;
  isTemplate?: boolean;
  phases: TrainingProgramPhasePayload[];
  workouts: TrainingProgramWorkoutPayload[];
}
export interface TrainingProgramPhase extends TrainingProgramPhasePayload {
  id: string;
  sortOrder: number;
}
export interface TrainingProgramWorkout extends TrainingProgramWorkoutPayload {
  id: string;
  phaseId: string | null;
  routine: {
    id: string;
    name: string;
    isAvailable: boolean;
    exerciseCount: number;
  } | null;
}
export interface TrainingProgram extends Omit<
  SaveTrainingProgramPayload,
  "phases" | "workouts"
> {
  id: string;
  status: TrainingProgramStatus;
  difficulty: TrainingProgramDifficulty;
  phaseCount: number;
  workoutCount: number;
  restDayCount: number;
  enrollmentCount: number;
  phases: TrainingProgramPhase[];
  workouts: TrainingProgramWorkout[];
  createdAt: string;
  updatedAt: string;
}
export interface TrainingProgramQuery {
  status?: TrainingProgramStatus;
  search?: string;
}
export interface TrainingEnrollment {
  id: string;
  programId: string;
  program: Pick<
    TrainingProgram,
    "id" | "name" | "difficulty" | "durationWeeks"
  >;
  status: TrainingEnrollmentStatus;
  startDate: string;
  endDate: string;
  timezone: string;
  pausedAt: string | null;
  completedAt: string | null;
  cancelledAt: string | null;
  progress: {
    total: number;
    completed: number;
    skipped: number;
    pending: number;
    inProgress: number;
    removed: number;
    percentage: number;
  };
  tasks: Pick<
    PlannerTask,
    "id" | "type" | "status" | "title" | "scheduledDate" | "programWorkoutId"
  >[];
  createdAt: string;
  updatedAt: string;
}
