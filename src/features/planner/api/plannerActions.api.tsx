import { plannerApi } from "./planner.api";

import type {
  PlannerTask,
  DuplicatePlannerTaskParams,
  CopyPlannerWeekPayload,
  CopyPlannerWeekResponse,
} from "../types/planner.types";

const BASE_URL = "/planner/tasks";

export const plannerActionsApi = plannerApi.injectEndpoints({
  endpoints: (builder) => ({
    duplicatePlannerTask: builder.mutation<
      PlannerTask,
      DuplicatePlannerTaskParams
    >({
      query: ({ id, data }) => ({
        url: `${BASE_URL}/${id}/duplicate`,
        method: "POST",
        body: data,
      }),

      invalidatesTags: [
        "PlannerTasks",
        "PlannerStatistics",
        "PlannerMuscleLoad",
        "PlannerRecovery",
        "PlannerInsights",
        "PlannerEnrollments",
        "PlannerReminders",
      ],
    }),

    copyPlannerWeek: builder.mutation<
      CopyPlannerWeekResponse,
      CopyPlannerWeekPayload
    >({
      query: (data) => ({
        url: `${BASE_URL}/copy-week`,
        method: "POST",
        body: data,
      }),

      invalidatesTags: [
        "PlannerTasks",
        "PlannerStatistics",
        "PlannerMuscleLoad",
        "PlannerRecovery",
        "PlannerInsights",
        "PlannerEnrollments",
        "PlannerReminders",
      ],
    }),
  }),

  overrideExisting: false,
});

export const { useDuplicatePlannerTaskMutation, useCopyPlannerWeekMutation } =
  plannerActionsApi;
