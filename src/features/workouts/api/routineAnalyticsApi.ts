import { api } from "@/services/api";

import type {
  RoutineStatistics,
  RoutineProgress,
  RoutineProgressParams,
} from "../types/routine-analytics.types";

export const routineAnalyticsApi = api
  .enhanceEndpoints({
    addTagTypes: ["RoutineAnalytics"],
  })
  .injectEndpoints({
    endpoints: (builder) => ({
      getRoutineStatistics: builder.query<RoutineStatistics, string>({
        query: (routineId) => `/workouts/routines/${routineId}/statistics`,

        providesTags: (_result, _error, routineId) => [
          { type: "RoutineAnalytics", id: routineId },
        ],
      }),

      getRoutineProgress: builder.query<RoutineProgress, RoutineProgressParams>(
        {
          query: ({ routineId, ...params }) => ({
            url: `/workouts/routines/${routineId}/progress`,
            params,
          }),

          providesTags: (_result, _error, { routineId }) => [
            { type: "RoutineAnalytics", id: routineId },
          ],
        },
      ),
    }),

    overrideExisting: false,
  });

export const { useGetRoutineStatisticsQuery, useGetRoutineProgressQuery } =
  routineAnalyticsApi;
