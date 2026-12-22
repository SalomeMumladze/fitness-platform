import { plannerApi } from "./planner.api";
import type { PlannerDateRange } from "../types/planner.types";
import type {
  PlannerStatistics,
  PlannerMuscleLoad,
  PlannerRecovery,
  PlannerReadiness,
  PlannerReadinessList,
  PlannerReadinessPayload,
} from "../types/planner-statistics.types";

export const plannerStatisticsApi = plannerApi.injectEndpoints({
  endpoints: (builder) => ({
    getPlannerStatistics: builder.query<PlannerStatistics, PlannerDateRange>({
      query: (params) => ({ url: "/planner/statistics", params }),
      providesTags: ["PlannerStatistics"],
    }),
    getPlannerMuscleLoad: builder.query<PlannerMuscleLoad, PlannerDateRange>({
      query: (params) => ({ url: "/planner/muscle-load", params }),
      providesTags: ["PlannerMuscleLoad"],
    }),
    getPlannerRecovery: builder.query<PlannerRecovery, void>({
      query: () => "/planner/recovery",
      providesTags: ["PlannerRecovery"],
    }),
    getPlannerReadiness: builder.query<PlannerReadinessList, PlannerDateRange>({
      query: (params) => ({ url: "/planner/readiness", params }),
      providesTags: ["PlannerReadiness"],
    }),
    getPlannerReadinessToday: builder.query<PlannerReadiness | null, void>({
      query: () => "/planner/readiness/today",
      providesTags: ["PlannerReadiness"],
    }),
    getPlannerReadinessEntry: builder.query<
      PlannerReadiness | null,
      { date: string }
    >({
      query: (params) => ({ url: "/planner/readiness/entry", params }),
      providesTags: ["PlannerReadiness"],
    }),
    savePlannerReadiness: builder.mutation<
      PlannerReadiness,
      PlannerReadinessPayload
    >({
      query: (body) => ({ url: "/planner/readiness", method: "PUT", body }),
      invalidatesTags: [
        "PlannerReadiness",
        "PlannerRecovery",
        "PlannerInsights",
      ],
    }),
    deletePlannerReadiness: builder.mutation<
      { deleted: boolean },
      { date: string }
    >({
      query: (params) => ({
        url: "/planner/readiness",
        method: "DELETE",
        params,
      }),
      invalidatesTags: [
        "PlannerReadiness",
        "PlannerRecovery",
        "PlannerInsights",
      ],
    }),
  }),
});

export const {
  useGetPlannerStatisticsQuery,
  useGetPlannerMuscleLoadQuery,
  useGetPlannerRecoveryQuery,
  useGetPlannerReadinessQuery,
  useGetPlannerReadinessTodayQuery,
  useGetPlannerReadinessEntryQuery,
  useSavePlannerReadinessMutation,
  useDeletePlannerReadinessMutation,
} = plannerStatisticsApi;
