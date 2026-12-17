import { useRef, useState } from "react";
import { App } from "antd";
import { useFormik } from "formik";

import { useExerciseMutations } from "./useExerciseMutations";

import { INITIAL_EXERCISE_VALUES } from "../constants/exercise-form.constants";
import { validateExercise } from "../validation/validateExercise";

import type { ExerciseScope } from "../types/exercise-management.types";

import type {
  ExerciseFormValues,
  ExercisePayload,
  ExerciseMediaFiles,
  EditableExerciseMediaType,
} from "../types/exercise-form.types";

interface UseExerciseFormOptions {
  scope: ExerciseScope;
  exerciseId?: string;
  initialValues?: ExerciseFormValues;
  imageUrl?: string | null;
  videoUrl?: string | null;
  onClose: () => void;
}

const INITIAL_MEDIA_FILES: ExerciseMediaFiles = {
  image: null,
  video: null,
};

const MEDIA_KEYS = {
  IMAGE: "image",
  VIDEO: "video",
} as const;

const MEDIA_TYPES = ["IMAGE", "VIDEO"] as const;

export const useExerciseForm = ({
  scope,
  exerciseId,
  initialValues,
  imageUrl,
  videoUrl,
  onClose,
}: UseExerciseFormOptions) => {
  const { message } = App.useApp();

  const createdExerciseId = useRef<string | null>(null);

  const savedMedia = useRef(new Set<EditableExerciseMediaType>());

  const [mediaFiles, setMediaFiles] =
    useState<ExerciseMediaFiles>(INITIAL_MEDIA_FILES);

  const [removedMedia, setRemovedMedia] = useState<EditableExerciseMediaType[]>(
    [],
  );

  const {
    createExercise,
    updateExercise,
    uploadMedia,
    deleteMedia,
    isLoading: isMutating,
  } = useExerciseMutations(scope);

  const isEditing = Boolean(exerciseId);

  const mediaUrls = {
    image: removedMedia.includes("IMAGE") ? null : imageUrl,
    video: removedMedia.includes("VIDEO") ? null : videoUrl,
  };

  // Store selected files until submission.
  const handleMediaChange = (type: EditableExerciseMediaType, file: File) => {
    savedMedia.current.delete(type);

    setMediaFiles((previous) => ({
      ...previous,
      [MEDIA_KEYS[type]]: file,
    }));

    setRemovedMedia((previous) => previous.filter((item) => item !== type));
  };

  // Mark existing media for removal.
  const handleMediaRemove = (type: EditableExerciseMediaType) => {
    savedMedia.current.delete(type);

    setMediaFiles((previous) => ({
      ...previous,
      [MEDIA_KEYS[type]]: null,
    }));

    setRemovedMedia((previous) =>
      previous.includes(type) ? previous : [...previous, type],
    );
  };

  const resetMedia = () => {
    setMediaFiles(INITIAL_MEDIA_FILES);
    setRemovedMedia([]);

    savedMedia.current.clear();
    createdExerciseId.current = null;
  };

  // Synchronize media without repeating successful uploads.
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

  const formik = useFormik<ExerciseFormValues>({
    initialValues: initialValues ?? INITIAL_EXERCISE_VALUES,

    validate: validateExercise,

    onSubmit: async (values, helpers) => {
      if (!values.difficulty) return;

      const payload: ExercisePayload = {
        ...values,
        name: values.name.trim(),
        description: values.description.trim(),
        difficulty: values.difficulty,
      };

      let id = exerciseId ?? createdExerciseId.current;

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

  const isLoading = formik.isSubmitting || isMutating;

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
