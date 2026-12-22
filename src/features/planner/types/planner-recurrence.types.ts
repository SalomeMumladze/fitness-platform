import type { PlannerTaskType, PlannerWeekday } from "./planner.types";

export interface PlannerRecurrenceRoutine {
  id: string;
  name: string;
  isAvailable: boolean;
}

export interface PlannerRecurrence {
  id: string;

  type: PlannerTaskType;

  title: string;
  description: string | null;

  routineId: string | null;
  routine: PlannerRecurrenceRoutine | null;

  weekdays: PlannerWeekday[];
  interval: number;

  startDate: string;
  endDate: string | null;

  isActive: boolean;

  createdAt: string;
  updatedAt: string;
}

export interface PlannerRecurrencesResponse {
  total: number;
  items: PlannerRecurrence[];
}

export interface CreatePlannerRecurrencePayload {
  routineId: string;

  description?: string;

  weekdays: PlannerWeekday[];
  interval?: number;

  startDate: string;
  endDate?: string | null;
}

export interface UpdatePlannerRecurrencePayload {
  description?: string | null;

  weekdays?: PlannerWeekday[];
  interval?: number;

  endDate?: string | null;

  isActive?: boolean;
}

export interface UpdatePlannerRecurrenceParams {
  id: string;
  data: UpdatePlannerRecurrencePayload;
}

export interface DeletePlannerRecurrenceResponse {
  id: string;
  deleted: boolean;
  isActive: boolean;
}
