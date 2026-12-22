import { plannerApi } from "./planner.api";

import type {
  PlannerRecurrence,
  PlannerRecurrencesResponse,
  CreatePlannerRecurrencePayload,
  UpdatePlannerRecurrenceParams,
  DeletePlannerRecurrenceResponse,
} from "../types/planner-recurrence.types";

const BASE_URL = "/planner/recurrences";

export const plannerRecurrenceApi = plannerApi.injectEndpoints({
  endpoints: (builder) => ({
    getPlannerRecurrences: builder.query<PlannerRecurrencesResponse, void>({
      query: () => BASE_URL,

      providesTags: ["PlannerRecurrences"],
    }),

    getPlannerRecurrenceById: builder.query<PlannerRecurrence, string>({
      query: (id) => `${BASE_URL}/${id}`,

      providesTags: ["PlannerRecurrences"],
    }),

    createPlannerRecurrence: builder.mutation<
      PlannerRecurrence,
      CreatePlannerRecurrencePayload
    >({
      query: (data) => ({
        url: BASE_URL,
        method: "POST",
        body: data,
      }),

      invalidatesTags: [
        "PlannerRecurrences",
        "PlannerTasks",
        "PlannerStatistics",
      ],
    }),

    updatePlannerRecurrence: builder.mutation<
      PlannerRecurrence,
      UpdatePlannerRecurrenceParams
    >({
      query: ({ id, data }) => ({
        url: `${BASE_URL}/${id}`,
        method: "PATCH",
        body: data,
      }),

      invalidatesTags: [
        "PlannerRecurrences",
        "PlannerTasks",
        "PlannerStatistics",
      ],
    }),

    deletePlannerRecurrence: builder.mutation<
      DeletePlannerRecurrenceResponse,
      string
    >({
      query: (id) => ({
        url: `${BASE_URL}/${id}`,
        method: "DELETE",
      }),

      invalidatesTags: [
        "PlannerRecurrences",
        "PlannerTasks",
        "PlannerStatistics",
      ],
    }),
  }),

  overrideExisting: false,
});

export const {
  useGetPlannerRecurrencesQuery,
  useGetPlannerRecurrenceByIdQuery,
  useCreatePlannerRecurrenceMutation,
  useUpdatePlannerRecurrenceMutation,
  useDeletePlannerRecurrenceMutation,
} = plannerRecurrenceApi;
