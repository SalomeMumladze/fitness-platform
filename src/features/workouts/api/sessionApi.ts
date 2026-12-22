import { api } from "@/services/api";

import type {
  WorkoutSession,
  StartSessionParams,
  UpdateSessionParams,
  UpdateSessionHistoryParams,
  SessionVersionParams,
  SessionHistoryParams,
  SessionHistoryResponse,
  DeleteSessionResponse,
} from "../types/session.types";

const BASE_URL = "/workouts/sessions";

export const sessionsApi = api
  .enhanceEndpoints({
    addTagTypes: [
      "WorkoutSessions",
      "ExerciseHistory",
      "ExerciseStatistics",
      "ExerciseProgress",
      "RoutineAnalytics",
      "PlannerTasks",
      "PlannerStatistics",
      "PlannerMuscleLoad",
      "PlannerRecovery",
      "PlannerInsights",
      "PlannerEnrollments",
      "PlannerReminders",
    ],
  })
  .injectEndpoints({
    endpoints: (builder) => ({
      getActiveSession: builder.query<WorkoutSession | null, void>({
        query: () => `${BASE_URL}/active`,

        providesTags: (result) => [
          { type: "WorkoutSessions", id: "ACTIVE" },

          ...(result
            ? [
                {
                  type: "WorkoutSessions" as const,
                  id: result.id,
                },
              ]
            : []),
        ],
      }),

      getSessionById: builder.query<WorkoutSession, string>({
        query: (id) => `${BASE_URL}/${id}`,

        providesTags: (_, __, id) => [{ type: "WorkoutSessions", id }],
      }),

      getSessionHistory: builder.query<
        SessionHistoryResponse,
        SessionHistoryParams
      >({
        query: (params) => ({
          url: BASE_URL,
          params,
        }),

        providesTags: (result) => [
          { type: "WorkoutSessions", id: "HISTORY" },

          ...(result?.items.map(({ id }) => ({
            type: "WorkoutSessions" as const,
            id,
          })) ?? []),
        ],
      }),

      startSession: builder.mutation<WorkoutSession, StartSessionParams>({
        query: ({ data, language }) => ({
          url: BASE_URL,
          method: "POST",
          params: { language },
          body: data,
        }),

        invalidatesTags: (result) =>
          result
            ? [
                "PlannerTasks",
                "PlannerStatistics",
                "PlannerMuscleLoad",
                "PlannerRecovery",
                "PlannerInsights",
                "PlannerEnrollments",
                "PlannerReminders",
                "RoutineAnalytics",

                {
                  type: "WorkoutSessions",
                  id: "ACTIVE",
                },
              ]
            : [],
      }),

      updateSession: builder.mutation<WorkoutSession, UpdateSessionParams>({
        query: ({ id, data, language }) => ({
          url: `${BASE_URL}/${id}`,
          method: "PATCH",
          params: { language },
          body: data,
        }),

        async onQueryStarted({ id }, { dispatch, queryFulfilled }) {
          try {
            const { data } = await queryFulfilled;

            dispatch(
              sessionsApi.util.updateQueryData(
                "getActiveSession",
                undefined,
                (draft) => {
                  if (draft?.id === id) {
                    Object.assign(draft, data);
                  }
                },
              ),
            );

            dispatch(
              sessionsApi.util.updateQueryData(
                "getSessionById",
                id,
                () => data,
              ),
            );
          } catch {
            // Handled by the autosave hook.
          }
        },
      }),

      finishSession: builder.mutation<WorkoutSession, SessionVersionParams>({
        query: ({ id, updatedAt }) => ({
          url: `${BASE_URL}/${id}/finish`,
          method: "POST",
          body: { updatedAt },
        }),

        invalidatesTags: (result, _, { id }) =>
          result
            ? [
                "PlannerTasks",
                "PlannerStatistics",
                "PlannerMuscleLoad",
                "PlannerRecovery",
                "PlannerInsights",
                "PlannerEnrollments",
                "PlannerReminders",
                "RoutineAnalytics",

                { type: "WorkoutSessions", id },
                { type: "WorkoutSessions", id: "ACTIVE" },
                { type: "WorkoutSessions", id: "HISTORY" },
                "ExerciseHistory",
                "ExerciseStatistics",
                "ExerciseProgress",
              ]
            : [],
      }),

      cancelSession: builder.mutation<WorkoutSession, SessionVersionParams>({
        query: ({ id, updatedAt }) => ({
          url: `${BASE_URL}/${id}/cancel`,
          method: "POST",
          body: { updatedAt },
        }),

        invalidatesTags: (result, _, { id }) =>
          result
            ? [
                "PlannerTasks",
                "PlannerStatistics",
                "PlannerMuscleLoad",
                "PlannerRecovery",
                "PlannerInsights",
                "PlannerEnrollments",
                "PlannerReminders",
                "RoutineAnalytics",

                { type: "WorkoutSessions", id },
                { type: "WorkoutSessions", id: "ACTIVE" },
              ]
            : [],
      }),

      updateSessionHistory: builder.mutation<
        WorkoutSession,
        UpdateSessionHistoryParams
      >({
        query: ({ id, data, language }) => ({
          url: `${BASE_URL}/${id}/history`,
          method: "PATCH",
          params: { language },
          body: data,
        }),

        invalidatesTags: (result, _, { id }) =>
          result
            ? [
                "PlannerTasks",
                "PlannerStatistics",
                "PlannerMuscleLoad",
                "PlannerRecovery",
                "PlannerInsights",
                "PlannerEnrollments",
                "PlannerReminders",
                "RoutineAnalytics",

                { type: "WorkoutSessions", id },
                { type: "WorkoutSessions", id: "HISTORY" },
                "ExerciseHistory",
                "ExerciseStatistics",
                "ExerciseProgress",
              ]
            : [],
      }),

      deleteSessionHistory: builder.mutation<DeleteSessionResponse, string>({
        query: (id) => ({
          url: `${BASE_URL}/${id}`,
          method: "DELETE",
        }),

        invalidatesTags: (result, _, id) =>
          result
            ? [
                "PlannerTasks",
                "PlannerStatistics",
                "PlannerMuscleLoad",
                "PlannerRecovery",
                "PlannerInsights",
                "PlannerEnrollments",
                "PlannerReminders",
                "RoutineAnalytics",

                { type: "WorkoutSessions", id },
                { type: "WorkoutSessions", id: "HISTORY" },
                "ExerciseHistory",
                "ExerciseStatistics",
                "ExerciseProgress",
              ]
            : [],
      }),
    }),

    overrideExisting: false,
  });

export const {
  useGetActiveSessionQuery,
  useGetSessionByIdQuery,
  useGetSessionHistoryQuery,
  useStartSessionMutation,
  useUpdateSessionMutation,
  useFinishSessionMutation,
  useCancelSessionMutation,
  useUpdateSessionHistoryMutation,
  useDeleteSessionHistoryMutation,
} = sessionsApi;
