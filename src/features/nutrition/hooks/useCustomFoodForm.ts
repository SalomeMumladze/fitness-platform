import { useState } from "react";
import { App } from "antd";
import { useFormik } from "formik";

import {
  useCreateCustomFoodMutation,
  useUpdateCustomFoodMutation,
  useUploadCustomFoodImageMutation,
  useDeleteCustomFoodImageMutation,
} from "../api/custom-food.api";

import {
  getCustomFoodInitialValues,
  buildCustomFoodPayload,
} from "../utils/custom-food.utils";

import { validateCustomFood } from "../validation/validateCustomFood";

import type { CustomFoodValues } from "../types/custom-food.types";
import type { FoodDetails } from "../types/food.types";

interface UseCustomFoodFormOptions {
  food?: FoodDetails;
  onClose: () => void;
}

export const useCustomFoodForm = ({
  food,
  onClose,
}: UseCustomFoodFormOptions) => {
  const { message } = App.useApp();

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageRemoved, setImageRemoved] = useState(false);
  const [createdFoodId, setCreatedFoodId] = useState<string | null>(null);

  const isEditing = Boolean(food);

  const [createFood, { isLoading: isCreating }] = useCreateCustomFoodMutation();

  const [updateFood, { isLoading: isUpdating }] = useUpdateCustomFoodMutation();

  const [uploadImage, { isLoading: isUploading }] =
    useUploadCustomFoodImageMutation();

  const [deleteImage, { isLoading: isDeleting }] =
    useDeleteCustomFoodImageMutation();

  const resetImage = () => {
    setImageFile(null);
    setImageRemoved(false);
    setCreatedFoodId(null);
  };

  const handleImageChange = (file: File | null) => {
    setImageFile(file);
    setImageRemoved(false);
  };

  const handleImageRemove = () => {
    setImageFile(null);
    setImageRemoved(true);
  };

  const formik = useFormik<CustomFoodValues>({
    initialValues: getCustomFoodInitialValues(food),

    enableReinitialize: true,

    validate: validateCustomFood,

    onSubmit: async (values, helpers) => {
      const payload = buildCustomFoodPayload(values);

      if (!payload) return;

      let foodId = food?.id ?? createdFoodId;

      // Save food details.
      try {
        if (foodId) {
          await updateFood({
            id: foodId,
            data: payload,
          }).unwrap();
        } else {
          const result = await createFood(payload).unwrap();

          foodId = result.id;

          // Prevent duplicate creation on retry.
          setCreatedFoodId(foodId);
        }
      } catch {
        message.error("Failed to save food.");
        return;
      }

      // Apply pending image changes.
      try {
        if (imageFile) {
          await uploadImage({
            foodId,
            file: imageFile,
          }).unwrap();
        } else if (imageRemoved && food?.imageUrl) {
          await deleteImage(foodId).unwrap();
        }
      } catch {
        message.error(
          "Food saved, but the photo could not be updated. Please try again.",
        );

        return;
      }

      message.success(
        isEditing ? "Food updated successfully." : "Food created successfully.",
      );

      helpers.resetForm();
      resetImage();
      onClose();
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
    resetImage();
    onClose();
  };

  return {
    formik,
    isEditing,
    isLoading,
    createdFoodId,
    imageFile,
    imageRemoved,
    handleImageChange,
    handleImageRemove,
    handleClose,
  };
};
