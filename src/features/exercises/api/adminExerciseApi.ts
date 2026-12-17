import { api } from "@/services/api";

import type {
  CreateCustomExercisePayload,
  UpdateCustomExerciseParams,
  CustomExerciseResponse,
  UploadCustomExerciseMediaParams,
  DeleteCustomExerciseMediaParams,
} from "../types/custom-exercise.types";
import type { Language } from "../types/exercise.types";
import type { UpdateExerciseVisibilityParams } from "../types/exercise-management.types";

export const adminExerciseApi = api
  .enhanceEndpoints({
    addTagTypes: ["Exercises", "ExerciseDetails", "FavoriteExercises"],
  })
  .injectEndpoints({
    endpoints: (builder) => ({
      createSystemExercise: builder.mutation<
        CustomExerciseResponse,
        CreateCustomExercisePayload
      >({
        query: (data) => ({
          url: "/exercises/admin",
          method: "POST",
          body: data,
        }),
        invalidatesTags: ["Exercises"],
      }),

      updateSystemExercise: builder.mutation<
        CustomExerciseResponse,
        UpdateCustomExerciseParams & { language: Language }
      >({
        query: ({ id, data, language }) => ({
          url: `/exercises/admin/${id}`,
          method: "PATCH",
          params: { language },
          body: data,
        }),

        invalidatesTags: ["Exercises", "ExerciseDetails"],
      }),

      deleteSystemExercise: builder.mutation<CustomExerciseResponse, string>({
        query: (id) => ({
          url: `/exercises/admin/${id}`,
          method: "DELETE",
        }),
        invalidatesTags: ["Exercises", "ExerciseDetails", "FavoriteExercises"],
      }),

      updateSystemExerciseVisibility: builder.mutation<
        CustomExerciseResponse,
        UpdateExerciseVisibilityParams
      >({
        query: ({ id, isActive }) => ({
          url: `/exercises/admin/${id}/visibility`,
          method: "PATCH",
          body: { isActive },
        }),
        invalidatesTags: ["Exercises", "ExerciseDetails"],
      }),

      uploadSystemExerciseMedia: builder.mutation<
        void,
        UploadCustomExerciseMediaParams
      >({
        query: ({ exerciseId, file, type }) => {
          const body = new FormData();

          body.append("file", file);

          return {
            url: `/exercises/admin/${exerciseId}/media/${type}`,
            method: "PUT",
            body,
          };
        },
        invalidatesTags: ["Exercises", "ExerciseDetails"],
      }),

      deleteSystemExerciseMedia: builder.mutation<
        void,
        DeleteCustomExerciseMediaParams
      >({
        query: ({ exerciseId, type }) => ({
          url: `/exercises/admin/${exerciseId}/media/${type}`,
          method: "DELETE",
        }),
        invalidatesTags: ["Exercises", "ExerciseDetails"],
      }),
    }),
  });

export const {
  useCreateSystemExerciseMutation,
  useUpdateSystemExerciseMutation,
  useDeleteSystemExerciseMutation,
  useUpdateSystemExerciseVisibilityMutation,
  useUploadSystemExerciseMediaMutation,
  useDeleteSystemExerciseMediaMutation,
} = adminExerciseApi;
