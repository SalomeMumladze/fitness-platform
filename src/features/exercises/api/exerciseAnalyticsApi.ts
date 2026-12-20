import { api } from "@/services/api";

import type {
  ExerciseAnalyticsParams,
  ExerciseStatisticsResponse,
  ExerciseProgressResponse,
  ExerciseHistoryParams,
  ExerciseHistoryResponse,
  ExerciseRoutinesResponse,
} from "@/features/exercises/types/exercise-analytics.types";

export const exerciseAnalyticsApi = api
  .enhanceEndpoints({
    addTagTypes: [
      "ExerciseStatistics",
      "ExerciseProgress",
      "ExerciseHistory",
      "ExerciseRoutines",
    ],
  })
  .injectEndpoints({
    endpoints: (builder) => ({
      getExerciseStatistics: builder.query<
        ExerciseStatisticsResponse,
        ExerciseAnalyticsParams
      >({
        query: ({ exerciseId, ...params }) => ({
          url: `/exercises/${exerciseId}/statistics`,
          params,
        }),

        providesTags: (_result, _error, { exerciseId }) => [
          {
            type: "ExerciseStatistics",
            id: exerciseId,
          },
        ],
      }),

      getExerciseProgress: builder.query<
        ExerciseProgressResponse,
        ExerciseAnalyticsParams
      >({
        query: ({ exerciseId, ...params }) => ({
          url: `/exercises/${exerciseId}/progress`,
          params,
        }),

        providesTags: (_result, _error, { exerciseId }) => [
          {
            type: "ExerciseProgress",
            id: exerciseId,
          },
        ],
      }),

      getExerciseHistory: builder.query<
        ExerciseHistoryResponse,
        ExerciseHistoryParams
      >({
        query: ({ exerciseId, ...params }) => ({
          url: `/exercises/${exerciseId}/history`,
          params,
        }),

        providesTags: (_result, _error, { exerciseId }) => [
          {
            type: "ExerciseHistory",
            id: exerciseId,
          },
        ],
      }),

      getExerciseRoutines: builder.query<ExerciseRoutinesResponse, string>({
        query: (exerciseId) => `/exercises/${exerciseId}/routines`,

        providesTags: (_result, _error, exerciseId) => [
          {
            type: "ExerciseRoutines",
            id: exerciseId,
          },
        ],
      }),
    }),

    overrideExisting: false,
  });

export const {
  useGetExerciseStatisticsQuery,
  useGetExerciseProgressQuery,
  useGetExerciseHistoryQuery,
  useGetExerciseRoutinesQuery,
} = exerciseAnalyticsApi;
