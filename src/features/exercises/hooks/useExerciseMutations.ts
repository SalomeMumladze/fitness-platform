import { useLanguage } from "@/features/language/hooks/useLanguage";

import {
  useCreateCustomExerciseMutation,
  useUpdateCustomExerciseMutation,
  useDeleteCustomExerciseMutation,
  useUploadCustomExerciseMediaMutation,
  useDeleteCustomExerciseMediaMutation,
  useUpdateCustomExerciseVisibilityMutation,
} from "../api/customExerciseApi";

import {
  useCreateSystemExerciseMutation,
  useUpdateSystemExerciseMutation,
  useDeleteSystemExerciseMutation,
  useUploadSystemExerciseMediaMutation,
  useDeleteSystemExerciseMediaMutation,
  useUpdateSystemExerciseVisibilityMutation,
} from "../api/adminExerciseApi";

import type { UpdateCustomExerciseParams } from "../types/custom-exercise.types";
import type { ExerciseScope } from "../types/exercise-management.types";

export const useExerciseMutations = (scope: ExerciseScope) => {
  const { language } = useLanguage();

  const customCreate = useCreateCustomExerciseMutation();
  const customUpdate = useUpdateCustomExerciseMutation();
  const customDelete = useDeleteCustomExerciseMutation();
  const customUpload = useUploadCustomExerciseMediaMutation();
  const customDeleteMedia = useDeleteCustomExerciseMediaMutation();
  const customVisibility = useUpdateCustomExerciseVisibilityMutation();

  const systemCreate = useCreateSystemExerciseMutation();
  const systemUpdate = useUpdateSystemExerciseMutation();
  const systemDelete = useDeleteSystemExerciseMutation();
  const systemUpload = useUploadSystemExerciseMediaMutation();
  const systemDeleteMedia = useDeleteSystemExerciseMediaMutation();
  const systemVisibility = useUpdateSystemExerciseVisibilityMutation();

  const isCustom = scope === "CUSTOM";

  const create = isCustom ? customCreate : systemCreate;
  const remove = isCustom ? customDelete : systemDelete;
  const upload = isCustom ? customUpload : systemUpload;
  const deleteMedia = isCustom ? customDeleteMedia : systemDeleteMedia;
  const visibility = isCustom ? customVisibility : systemVisibility;

  const updateExercise = (params: UpdateCustomExerciseParams) =>
    isCustom
      ? customUpdate[0](params)
      : systemUpdate[0]({
          ...params,
          language,
        });

  const isUpdating = isCustom
    ? customUpdate[1].isLoading
    : systemUpdate[1].isLoading;

  return {
    createExercise: create[0],
    updateExercise,
    deleteExercise: remove[0],
    uploadMedia: upload[0],
    deleteMedia: deleteMedia[0],
    updateVisibility: visibility[0],

    isLoading:
      create[1].isLoading ||
      isUpdating ||
      remove[1].isLoading ||
      upload[1].isLoading ||
      deleteMedia[1].isLoading ||
      visibility[1].isLoading,
  };
};
