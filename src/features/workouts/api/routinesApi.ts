import { api } from "@/services/api";

import type { Language } from "@/features/language/types/language.types";

import type {
  WorkoutRoutine,
  GetRoutineParams,
  CreateRoutineParams,
  UpdateRoutineParams,
  DeleteRoutineResponse,
} from "../types/routine.types";

const ROUTINES_URL = "/workouts/routines";

export const routinesApi = api
  .enhanceEndpoints({
    addTagTypes: ["Routines"],
  })
  .injectEndpoints({
    endpoints: (builder) => ({
      getRoutines: builder.query<WorkoutRoutine[], Language>({
        query: (language) => ({
          url: ROUTINES_URL,
          params: { language },
        }),

        providesTags: (result) => [
          { type: "Routines", id: "LIST" },

          ...(result ?? []).map(({ id }) => ({
            type: "Routines" as const,
            id,
          })),
        ],
      }),

      getRoutineById: builder.query<WorkoutRoutine, GetRoutineParams>({
        query: ({ id, language }) => ({
          url: `${ROUTINES_URL}/${id}`,
          params: { language },
        }),

        providesTags: (_result, _error, { id }) => [{ type: "Routines", id }],
      }),

      createRoutine: builder.mutation<WorkoutRoutine, CreateRoutineParams>({
        query: ({ data, language }) => ({
          url: ROUTINES_URL,
          method: "POST",
          params: { language },
          body: data,
        }),

        invalidatesTags: (_result, error) =>
          error ? [] : [{ type: "Routines", id: "LIST" }],
      }),

      updateRoutine: builder.mutation<WorkoutRoutine, UpdateRoutineParams>({
        query: ({ id, data, language }) => ({
          url: `${ROUTINES_URL}/${id}`,
          method: "PATCH",
          params: { language },
          body: data,
        }),

        invalidatesTags: (_result, error, { id }) =>
          error
            ? []
            : [
                { type: "Routines", id },
                { type: "Routines", id: "LIST" },
              ],
      }),

      deleteRoutine: builder.mutation<DeleteRoutineResponse, string>({
        query: (id) => ({
          url: `${ROUTINES_URL}/${id}`,
          method: "DELETE",
        }),

        invalidatesTags: (_result, error, id) =>
          error
            ? []
            : [
                { type: "Routines", id },
                { type: "Routines", id: "LIST" },
              ],
      }),

      duplicateRoutine: builder.mutation<WorkoutRoutine, GetRoutineParams>({
        query: ({ id, language }) => ({
          url: `${ROUTINES_URL}/${id}/duplicate`,
          method: "POST",
          params: { language },
        }),

        invalidatesTags: (_result, error) =>
          error ? [] : [{ type: "Routines", id: "LIST" }],
      }),

      
    }),
  });

export const {
  useGetRoutinesQuery,
  useGetRoutineByIdQuery,
  useCreateRoutineMutation,
  useUpdateRoutineMutation,
  useDeleteRoutineMutation,
  useDuplicateRoutineMutation,
} = routinesApi;
