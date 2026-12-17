import { useMemo } from "react";

import { useLanguage } from "@/features/language/hooks/useLanguage";

import {
  useGetExerciseCategoriesQuery,
  useGetExerciseMusclesQuery,
  useGetExerciseEquipmentQuery,
} from "../api/exercisesApi";

import type { CustomExerciseFormOptions } from "../components/custom/CustomExerciseForm";

export const useCustomExerciseOptions = () => {
  const { language } = useLanguage();

  const categories = useGetExerciseCategoriesQuery(language);
  const muscles = useGetExerciseMusclesQuery(language);
  const equipment = useGetExerciseEquipmentQuery(language);

  const options = useMemo<CustomExerciseFormOptions>(
    () => ({
      categories: (categories.data ?? []).map(({ id, name }) => ({
        label: name,
        value: id,
      })),

      muscles: (muscles.data ?? []).map(({ id, name }) => ({
        label: name,
        value: id,
      })),

      equipment: (equipment.data ?? []).map(({ id, name }) => ({
        label: name,
        value: id,
      })),

      difficulties: [
        { label: "Beginner", value: "BEGINNER" },
        { label: "Intermediate", value: "INTERMEDIATE" },
        { label: "Advanced", value: "ADVANCED" },
      ],

      mechanics: [
        { label: "Compound", value: "COMPOUND" },
        { label: "Isolation", value: "ISOLATION" },
      ],

      forces: [
        { label: "Push", value: "PUSH" },
        { label: "Pull", value: "PULL" },
        { label: "Static", value: "STATIC" },
      ],

      locations: [
        { label: "Home", value: "HOME" },
        { label: "Gym", value: "GYM" },
        { label: "Outdoors", value: "OUTDOORS" },
      ],
    }),
    [categories.data, muscles.data, equipment.data],
  );

  return {
    options,
    isLoading: categories.isLoading || muscles.isLoading || equipment.isLoading,

    isError: categories.isError || muscles.isError || equipment.isError,
  };
};
