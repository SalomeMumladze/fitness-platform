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
} from "../types/exercise.types";

export const exercisesApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getExercises: builder.query<ExercisesResponse, GetExercisesParams>({
      query: (params) => ({
        url: "/exercises",
        params,
      }),
    }),

    getExerciseCategories: builder.query<ExerciseCategory[], Language>({
      query: (language) => ({
        url: "/exercises/categories",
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

    getExerciseById: builder.query<ExerciseDetails, GetExerciseDetailsParams>({
      query: ({ id, language }) => ({
        url: `/exercises/details/${id}`,
        params: { language },
      }),
    }),
  }),
});

export const {
  useGetExercisesQuery,
  useGetExerciseCategoriesQuery,
  useGetExerciseEquipmentQuery,
  useGetExerciseMusclesQuery,
  useGetExerciseByIdQuery,
} = exercisesApi;
