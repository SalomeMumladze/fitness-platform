import { api } from "@/services/api";

import type {
  CreateCustomExercisePayload,
  UpdateCustomExerciseParams,
  CustomExerciseResponse,
  FavoriteExerciseResponse,
  UploadCustomExerciseMediaParams,
  DeleteCustomExerciseMediaParams,
} from "../types/custom-exercise.types";
import type { UpdateExerciseVisibilityParams } from "../types/exercise-management.types";

export const customExerciseApi = api
  .enhanceEndpoints({
    addTagTypes: ["Exercises", "ExerciseDetails", "FavoriteExercises"],
  })
  .injectEndpoints({
    endpoints: (builder) => ({
      createCustomExercise: builder.mutation<
        CustomExerciseResponse,
        CreateCustomExercisePayload
      >({
        query: (data) => ({
          url: "/exercises/custom",
          method: "POST",
          body: data,
        }),
        invalidatesTags: ["Exercises"],
      }),

      updateCustomExercise: builder.mutation<
        CustomExerciseResponse,
        UpdateCustomExerciseParams
      >({
        query: ({ id, data }) => ({
          url: `/exercises/custom/${id}`,
          method: "PATCH",
          body: data,
        }),
        invalidatesTags: ["Exercises", "ExerciseDetails"],
      }),

      updateCustomExerciseVisibility: builder.mutation<
        CustomExerciseResponse,
        UpdateExerciseVisibilityParams
      >({
        query: ({ id, isActive }) => ({
          url: `/exercises/custom/${id}/visibility`,
          method: "PATCH",
          body: { isActive },
        }),
        invalidatesTags: ["Exercises", "ExerciseDetails"],
      }),

      deleteCustomExercise: builder.mutation<CustomExerciseResponse, string>({
        query: (id) => ({
          url: `/exercises/custom/${id}`,
          method: "DELETE",
        }),
        invalidatesTags: ["Exercises", "ExerciseDetails", "FavoriteExercises"],
      }),

      getFavoriteExercises: builder.query<string[], void>({
        query: () => "/exercises/favorites",
        providesTags: ["FavoriteExercises"],
      }),

      addFavoriteExercise: builder.mutation<FavoriteExerciseResponse, string>({
        query: (exerciseId) => ({
          url: `/exercises/favorites/${exerciseId}`,
          method: "PUT",
        }),
        invalidatesTags: ["FavoriteExercises"],
      }),

      removeFavoriteExercise: builder.mutation<
        FavoriteExerciseResponse,
        string
      >({
        query: (exerciseId) => ({
          url: `/exercises/favorites/${exerciseId}`,
          method: "DELETE",
        }),
        invalidatesTags: ["FavoriteExercises"],
      }),

      uploadCustomExerciseMedia: builder.mutation<
        void,
        UploadCustomExerciseMediaParams
      >({
        query: ({ exerciseId, file, type }) => {
          const body = new FormData();

          body.append("file", file);

          return {
            url: `/exercises/custom/${exerciseId}/media/${type}`,
            method: "PUT",
            body,
          };
        },
        invalidatesTags: ["Exercises", "ExerciseDetails"],
      }),

      deleteCustomExerciseMedia: builder.mutation<
        void,
        DeleteCustomExerciseMediaParams
      >({
        query: ({ exerciseId, type }) => ({
          url: `/exercises/custom/${exerciseId}/media/${type}`,
          method: "DELETE",
        }),
        invalidatesTags: ["Exercises", "ExerciseDetails"],
      }),
    }),
  });

export const {
  useUpdateCustomExerciseVisibilityMutation,
  useCreateCustomExerciseMutation,
  useUpdateCustomExerciseMutation,
  useDeleteCustomExerciseMutation,
  useGetFavoriteExercisesQuery,
  useAddFavoriteExerciseMutation,
  useRemoveFavoriteExerciseMutation,
  useUploadCustomExerciseMediaMutation,
  useDeleteCustomExerciseMediaMutation,
} = customExerciseApi;
