import { api } from "@/services/api";

import type {
  PlannerDateRange,
  PlannerTasksResponse,
  PlannerTask,
  CreatePlannerTaskPayload,
  MovePlannerTaskParams,
  UpdatePlannerTaskParams,
  DeletePlannerTaskResponse,
} from "../types/planner.types";

const BASE_URL = "/planner/tasks";

export const plannerApi = api
  .enhanceEndpoints({
    addTagTypes: [
      "PlannerTasks",
      "PlannerStatistics",
      "PlannerRecurrences",
      "PlannerMuscleLoad",
      "PlannerRecovery",
      "PlannerReadiness",
      "PlannerPrograms",
      "PlannerEnrollments",
      "PlannerInsights",
      "PlannerSettings",
      "PlannerNotes",
      "PlannerReminders",
    ],
  })
  .injectEndpoints({
    endpoints: (builder) => ({
      getPlannerTasks: builder.query<PlannerTasksResponse, PlannerDateRange>({
        query: (params) => ({
          url: BASE_URL,
          params,
        }),

        providesTags: ["PlannerTasks"],
      }),

      getPlannerTaskById: builder.query<PlannerTask, string>({
        query: (id) => `${BASE_URL}/${id}`,

        providesTags: ["PlannerTasks"],
      }),

      createPlannerTask: builder.mutation<
        PlannerTask,
        CreatePlannerTaskPayload
      >({
        query: (data) => ({
          url: BASE_URL,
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

      movePlannerTask: builder.mutation<PlannerTask, MovePlannerTaskParams>({
        query: ({ id, data }) => ({
          url: `${BASE_URL}/${id}/move`,
          method: "PATCH",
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

      updatePlannerTask: builder.mutation<PlannerTask, UpdatePlannerTaskParams>(
        {
          query: ({ id, data }) => ({
            url: `${BASE_URL}/${id}`,
            method: "PATCH",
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
        },
      ),

      deletePlannerTask: builder.mutation<DeletePlannerTaskResponse, string>({
        query: (id) => ({
          url: `${BASE_URL}/${id}`,
          method: "DELETE",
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

export const {
  useGetPlannerTasksQuery,
  useGetPlannerTaskByIdQuery,
  useCreatePlannerTaskMutation,
  useMovePlannerTaskMutation,
  useUpdatePlannerTaskMutation,
  useDeletePlannerTaskMutation,
} = plannerApi;
