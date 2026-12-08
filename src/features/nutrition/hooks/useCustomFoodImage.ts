import { App } from "antd";

import {
  useUploadCustomFoodImageMutation,
  useDeleteCustomFoodImageMutation,
} from "../api/custom-food.api";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const useCustomFoodImage = (foodId: string) => {
  const { message } = App.useApp();

  const [uploadImage, { isLoading: isUploading }] =
    useUploadCustomFoodImageMutation();

  const [deleteImage, { isLoading: isDeleting }] =
    useDeleteCustomFoodImageMutation();

  const isLoading = isUploading || isDeleting;

  // Validate image type and size before cropping.
  const validateImage = (file: File): boolean => {
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      message.error("Only JPEG, PNG and WEBP images are allowed.");

      return false;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      message.error("Image must be smaller than 5 MB.");

      return false;
    }

    return true;
  };

  // Upload the selected image.
  const upload = async (file: File) => {
    if (!validateImage(file)) {
      throw new Error("Invalid image.");
    }

    try {
      const result = await uploadImage({
        foodId,
        file,
      }).unwrap();

      message.success("Food image updated.");

      return result;
    } catch (error) {
      message.error("Failed to upload image.");
      throw error;
    }
  };

  // Delete the current image.
  const remove = async () => {
    try {
      const result = await deleteImage(foodId).unwrap();

      message.success("Food image removed.");

      return result;
    } catch (error) {
      message.error("Failed to remove image.");
      throw error;
    }
  };

  return {
    upload,
    remove,
    validateImage,
    isLoading,
    isUploading,
    isDeleting,
  };
};
