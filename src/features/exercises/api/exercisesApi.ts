import { api } from "@/services/api";

import type {
  ExerciseCategory,
  Language,
  Equipment,
  Muscle,
} from "../types/exercise.types";

export const exercisesApi = api.injectEndpoints({
  endpoints: (builder) => ({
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
  }),
});

export const {
  useGetExerciseCategoriesQuery,
  useGetExerciseEquipmentQuery,
  useGetExerciseMusclesQuery,
} = exercisesApi;
