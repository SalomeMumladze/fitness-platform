import { useRef, useState } from "react";
import { App } from "antd";
import { useFormik } from "formik";

import {
  useCreateCustomExerciseMutation,
  useUpdateCustomExerciseMutation,
  useUploadCustomExerciseMediaMutation,
  useDeleteCustomExerciseMediaMutation,
} from "../api/customExerciseApi";

import { INITIAL_CUSTOM_EXERCISE_VALUES } from "../constants/custom-exercise.constants";
import { validateCustomExercise } from "../validation/validateCustomExercise";

import type {
  CustomExerciseValues,
  CreateCustomExercisePayload,
  CustomExerciseMediaFiles,
  CustomExerciseMediaType,
} from "../types/custom-exercise.types";

interface UseCustomExerciseFormOptions {
  exerciseId?: string;
  initialValues?: CustomExerciseValues;
  imageUrl?: string | null;
  videoUrl?: string | null;
  onClose: () => void;
}

const INITIAL_MEDIA_FILES: CustomExerciseMediaFiles = {
  image: null,
  video: null,
};

const MEDIA_KEYS = {
  IMAGE: "image",
  VIDEO: "video",
} as const;

const MEDIA_TYPES = ["IMAGE", "VIDEO"] as const;

export const useCustomExerciseForm = ({
  exerciseId,
  initialValues,
  imageUrl,
  videoUrl,
  onClose,
}: UseCustomExerciseFormOptions) => {
  const { message } = App.useApp();

  // Preserve the created exercise ID if media upload fails.
  const createdExerciseId = useRef<string | null>(null);

  const savedMedia = useRef(new Set<CustomExerciseMediaType>());

  const [mediaFiles, setMediaFiles] =
    useState<CustomExerciseMediaFiles>(INITIAL_MEDIA_FILES);

  const [removedMedia, setRemovedMedia] = useState<CustomExerciseMediaType[]>(
    [],
  );

  const [createExercise, { isLoading: isCreating }] =
    useCreateCustomExerciseMutation();

  const [updateExercise, { isLoading: isUpdating }] =
    useUpdateCustomExerciseMutation();

  const [uploadMedia, { isLoading: isUploading }] =
    useUploadCustomExerciseMediaMutation();

  const [deleteMedia, { isLoading: isDeleting }] =
    useDeleteCustomExerciseMediaMutation();

  const isEditing = Boolean(exerciseId);

  const mediaUrls = {
    image: removedMedia.includes("IMAGE") ? null : imageUrl,
    video: removedMedia.includes("VIDEO") ? null : videoUrl,
  };

  // Store selected files until form submission.
  const handleMediaChange = (type: CustomExerciseMediaType, file: File) => {
    const key = MEDIA_KEYS[type];

    savedMedia.current.delete(type);

    setMediaFiles((previous) => ({
      ...previous,
      [key]: file,
    }));

    setRemovedMedia((previous) => previous.filter((item) => item !== type));
  };

  // Mark media for removal.
  const handleMediaRemove = (type: CustomExerciseMediaType) => {
    const key = MEDIA_KEYS[type];

    savedMedia.current.delete(type);

    setMediaFiles((previous) => ({
      ...previous,
      [key]: null,
    }));

    setRemovedMedia((previous) =>
      previous.includes(type) ? previous : [...previous, type],
    );
  };

  // Reset local media state.
  const resetMedia = () => {
    setMediaFiles(INITIAL_MEDIA_FILES);
    setRemovedMedia([]);

    savedMedia.current.clear();
    createdExerciseId.current = null;
  };

  // Synchronize selected and removed media with the server.
  const saveMedia = async (id: string) => {
    for (const type of MEDIA_TYPES) {
      if (savedMedia.current.has(type)) continue;

      const file = mediaFiles[MEDIA_KEYS[type]];

      if (file) {
        await uploadMedia({
          exerciseId: id,
          type,
          file,
        }).unwrap();

        savedMedia.current.add(type);
      } else if (removedMedia.includes(type)) {
        await deleteMedia({
          exerciseId: id,
          type,
        }).unwrap();

        savedMedia.current.add(type);
      }
    }
  };

  const formik = useFormik<CustomExerciseValues>({
    initialValues: initialValues ?? INITIAL_CUSTOM_EXERCISE_VALUES,

    enableReinitialize: true,
    validate: validateCustomExercise,

    onSubmit: async (values, helpers) => {
      if (!values.difficulty) return;

      const payload: CreateCustomExercisePayload = {
        ...values,
        name: values.name.trim(),
        description: values.description.trim(),
        difficulty: values.difficulty,
      };

      let id = exerciseId ?? createdExerciseId.current;

      // Create or update exercise information.
      try {
        if (id) {
          await updateExercise({
            id,
            data: payload,
          }).unwrap();
        } else {
          const result = await createExercise(payload).unwrap();

          id = result.id;
          createdExerciseId.current = id;
        }
      } catch {
        message.error("Failed to save exercise.");
        return;
      }

      // Save media without recreating the exercise on retry.
      try {
        await saveMedia(id);

        message.success(isEditing ? "Exercise updated." : "Exercise created.");

        helpers.resetForm();
        resetMedia();
        onClose();
      } catch {
        message.error("Exercise saved, but media update failed. Please retry.");
      }
    },
  });

  const isLoading =
    formik.isSubmitting ||
    isCreating ||
    isUpdating ||
    isUploading ||
    isDeleting;

  const handleClose = () => {
    if (isLoading) return;

    formik.resetForm();
    resetMedia();
    onClose();
  };

  return {
    formik,
    isEditing,
    isLoading,
    mediaFiles,
    mediaUrls,
    handleMediaChange,
    handleMediaRemove,
    handleClose,
  };
};
