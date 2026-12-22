import { api } from "@/services/api";

import type {
  PlannerDateRange,
  PlannerTasksResponse,
  PlannerTask,
  CreatePlannerTaskPayload,
  MovePlannerTaskParams,
  UpdatePlannerTaskParams,
} from "../types/planner.types";

const BASE_URL = "/planner/tasks";

export const plannerApi = api
  .enhanceEndpoints({
    addTagTypes: ["PlannerTasks"],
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

      createPlannerTask: builder.mutation<
        PlannerTask,
        CreatePlannerTaskPayload
      >({
        query: (data) => ({
          url: BASE_URL,
          method: "POST",
          body: data,
        }),

        invalidatesTags: ["PlannerTasks"],
      }),

      movePlannerTask: builder.mutation<PlannerTask, MovePlannerTaskParams>({
        query: ({ id, data }) => ({
          url: `${BASE_URL}/${id}/move`,
          method: "PATCH",
          body: data,
        }),

        invalidatesTags: ["PlannerTasks"],
      }),

      updatePlannerTask: builder.mutation<PlannerTask, UpdatePlannerTaskParams>(
        {
          query: ({ id, data }) => ({
            url: `${BASE_URL}/${id}`,
            method: "PATCH",
            body: data,
          }),

          invalidatesTags: ["PlannerTasks"],
        },
      ),

      deletePlannerTask: builder.mutation<
        { id: string; deleted: boolean },
        string
      >({
        query: (id) => ({
          url: `${BASE_URL}/${id}`,
          method: "DELETE",
        }),

        invalidatesTags: ["PlannerTasks"],
      }),
    }),

    overrideExisting: false,
  });

export const {
  useGetPlannerTasksQuery,
  useCreatePlannerTaskMutation,
  useMovePlannerTaskMutation,
  useUpdatePlannerTaskMutation,
  useDeletePlannerTaskMutation,
} = plannerApi;
