import { api } from "@/services/api";

import type {
  CreateCustomExercisePayload,
  UpdateCustomExerciseParams,
  CustomExerciseResponse,
  FavoriteExerciseResponse,
} from "../types/custom-exercise.types";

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
    }),
  });

export const {
  useCreateCustomExerciseMutation,
  useUpdateCustomExerciseMutation,
  useDeleteCustomExerciseMutation,
  useGetFavoriteExercisesQuery,
  useAddFavoriteExerciseMutation,
  useRemoveFavoriteExerciseMutation,
} = customExerciseApi;
