import { api } from "@/services/api";

import type {
  ExerciseCategory,
  Language,
  Equipment,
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
  }),
});

export const { useGetExerciseCategoriesQuery, useGetExerciseEquipmentQuery } =
  exercisesApi;
