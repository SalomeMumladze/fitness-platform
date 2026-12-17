import { api } from "@/services/api";

import type {
  ExerciseCategory,
  Language,
  Equipment,
  Muscle,
  ExercisesResponse,
  GetExercisesParams,
  ExerciseDetails,
  GetExerciseDetailsParams,
  ExerciseMedia,
} from "../types/exercise.types";
import type { MuscleGroup } from "../components/muscle-map/MuscleMapFigure";

import type { UploadExerciseMediaParams } from "../types/exercise-media.types";

export const exercisesApi = api
  .enhanceEndpoints({
    addTagTypes: ["Exercises", "ExerciseDetails"],
  })
  .injectEndpoints({
    endpoints: (builder) => ({
      getExercises: builder.query<ExercisesResponse, GetExercisesParams>({
        query: (params) => ({
          url: "/exercises",
          params,
        }),
        providesTags: ["Exercises"],
      }),

      getExerciseCategories: builder.query<ExerciseCategory[], Language>({
        query: (language) => ({
          url: "/exercises/categories",
          params: { language },
        }),
      }),

      getMuscleHierarchy: builder.query<MuscleGroup[], string>({
        query: (language) => ({
          url: "/exercises/muscles/hierarchy",
          params: { language },
        }),
      }),

      getExerciseEquipment: builder.query<Equipment[], Language>({
        query: (language) => ({
          url: "/exercises/equipment",
          params: { language },
        }),
      }),

      getExerciseMuscles: builder.query<Muscle[], Language>({
        query: (language) => ({
          url: "/exercises/muscles",
          params: { language },
        }),
      }),

      getExerciseById: builder.query<ExerciseDetails, GetExerciseDetailsParams>(
        {
          query: ({ id, language }) => ({
            url: `/exercises/details/${id}`,
            params: { language },
          }),

          providesTags: (_result, _error, { id }) => [
            { type: "ExerciseDetails", id },
          ],
        },
      ),

      uploadExerciseMedia: builder.mutation<
        ExerciseMedia,
        UploadExerciseMediaParams
      >({
        query: ({ exerciseId, formData }) => ({
          url: `/exercises/${exerciseId}/media/upload`,
          method: "POST",
          body: formData,
        }),

        invalidatesTags: (_result, error, { exerciseId }) =>
          error
            ? []
            : [
                "Exercises",
                {
                  type: "ExerciseDetails",
                  id: exerciseId,
                },
              ],
      }),
    }),
  });

export const {
  useGetExercisesQuery,
  useGetExerciseCategoriesQuery,
  useGetMuscleHierarchyQuery,
  useGetExerciseEquipmentQuery,
  useGetExerciseMusclesQuery,
  useGetExerciseByIdQuery,
  useUploadExerciseMediaMutation,
} = exercisesApi;
