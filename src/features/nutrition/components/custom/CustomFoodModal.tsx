import { Modal } from "antd";
import { FormikProvider } from "formik";

import { useCustomFoodForm } from "../../hooks/useCustomFoodForm";

import { CustomFoodForm } from "./CustomFoodForm";

import type { FoodDetails } from "../../types/food.types";

interface CustomFoodModalProps {
  open: boolean;
  onClose: () => void;
  food?: FoodDetails;
}

export const CustomFoodModal = ({
  open,
  onClose,
  food,
}: CustomFoodModalProps) => {
  const {
    formik,
    isEditing,
    isLoading,
    createdFoodId,
    imageFile,
    imageRemoved,
    handleImageChange,
    handleImageRemove,
    handleClose,
  } = useCustomFoodForm({
    food,
    onClose,
  });

  return (
    <Modal
      open={open}
      title={isEditing ? "Edit food" : "Create custom food"}
      width={640}
      okText={isEditing || createdFoodId ? "Save changes" : "Create food"}
      onOk={() => formik.submitForm()}
      onCancel={handleClose}
      confirmLoading={isLoading}
      cancelButtonProps={{ disabled: isLoading }}
      maskClosable={!isLoading}
      closable={!isLoading}
      keyboard={!isLoading}
      destroyOnHidden
    >
      <FormikProvider value={formik}>
        <CustomFoodForm
          open={open}
          disabled={isLoading}
          imageUrl={food?.imageUrl ?? null}
          imageFile={imageFile}
          imageRemoved={imageRemoved}
          onImageChange={handleImageChange}
          onImageRemove={handleImageRemove}
        />
      </FormikProvider>
    </Modal>
  );
};
