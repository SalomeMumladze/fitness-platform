export type PlannerTaskType = "WORKOUT" | "REST_DAY";

export type PlannerTaskStatus =
  | "PENDING"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "SKIPPED";

export type PlannerEditableStatus = "PENDING" | "SKIPPED";

export type PlannerWeekday = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface PlannerRoutine {
  id: string;
  name: string;
  isAvailable: boolean;
  exerciseCount: number;
  setCount: number;
}

export interface PlannerTaskSession {
  id: string;
  name: string;
  status: "IN_PROGRESS" | "COMPLETED";
  startedAt: string;
  completedAt: string | null;
  durationSeconds: number | null;
}

export interface PlannerTaskRecurrence {
  id: string;
  weekdays: PlannerWeekday[];
  interval: number;
  isActive: boolean;
}

export interface PlannerSchedule {
  scheduledTime: string | null;
  timezone: string | null;
  estimatedDurationMinutes: number | null;
  reminderMinutes: number[];
}

export type PlannerSchedulingPayload = Partial<PlannerSchedule>;

export interface PlannerTask extends PlannerSchedule {
  programEnrollmentId: string | null;
  programWorkoutId: string | null;
  id: string;
  type: PlannerTaskType;
  status: PlannerTaskStatus;

  title: string;
  description: string | null;

  scheduledDate: string;
  sortOrder: number;

  routineId: string | null;
  routine: PlannerRoutine | null;

  recurrenceId: string | null;
  occurrenceDate: string | null;
  isRecurring: boolean;
  recurrence: PlannerTaskRecurrence | null;

  session: PlannerTaskSession | null;

  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PlannerDateRange {
  from: string;
  to: string;
}

export interface PlannerTasksResponse extends PlannerDateRange {
  total: number;
  items: PlannerTask[];
}

export interface CreatePlannerTaskPayload extends PlannerSchedulingPayload {
  type: PlannerTaskType;
  routineId?: string;
  scheduledDate: string;
  description?: string;
  sortOrder?: number;
}

export interface MovePlannerTaskPayload {
  scheduledDate: string;
  sortOrder: number;
}

export interface MovePlannerTaskParams {
  id: string;
  data: MovePlannerTaskPayload;
}

export interface UpdatePlannerTaskPayload extends PlannerSchedulingPayload {
  description?: string | null;
  status?: PlannerEditableStatus;
}

export interface UpdatePlannerTaskParams {
  id: string;
  data: UpdatePlannerTaskPayload;
}

export interface DeletePlannerTaskResponse {
  id: string;
  deleted: boolean;
}

export interface PlannerRoutineItem {
  id: string;
  name: string;
  exerciseCount: number;
  setCount: number;
}

export interface PlannerDay {
  date: string;
  label: string;
  dayNumber: number;
  isToday: boolean;
}

export type PlannerDragData =
  | {
      kind: "routine";
      routine: PlannerRoutineItem;
    }
  | {
      kind: "task";
      task: PlannerTask;
    };

export interface PlannerDropData {
  kind: "day" | "task";
  date: string;
  taskId?: string;
}

export interface DuplicatePlannerTaskPayload {
  scheduledDate: string;
  sortOrder?: number;
}

export interface DuplicatePlannerTaskParams {
  id: string;
  data: DuplicatePlannerTaskPayload;
}

export interface CopyPlannerWeekPayload {
  sourceWeekStart: string;
  targetWeekStart: string;
  includeSkipped?: boolean;
}

export interface CopyPlannerWeekResponse {
  sourceWeekStart: string;
  targetWeekStart: string;
  total: number;
  items: PlannerTask[];
}

export type PlannerTaskAction = "edit" | "move" | "duplicate";

export interface PlannerTaskActionState {
  action: PlannerTaskAction;
  task: PlannerTask;
}
