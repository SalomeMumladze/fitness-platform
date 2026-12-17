import { Divider, Modal } from "antd";
import { FormikProvider } from "formik";

import { useCustomExerciseForm } from "../../hooks/useCustomExerciseForm";

import {
  CustomExerciseForm,
  type CustomExerciseFormOptions,
} from "./CustomExerciseForm";

import { CustomExerciseMediaField } from "./CustomExerciseMediaField";

import type { CustomExerciseValues } from "../../types/custom-exercise.types";

interface CustomExerciseModalProps {
  open: boolean;
  onClose: () => void;
  exerciseId?: string;
  initialValues?: CustomExerciseValues;
  imageUrl?: string | null;
  videoUrl?: string | null;
  options: CustomExerciseFormOptions;
}

export const CustomExerciseModal = ({
  open,
  onClose,
  exerciseId,
  initialValues,
  imageUrl,
  videoUrl,
  options,
}: CustomExerciseModalProps) => {
  const {
    formik,
    isEditing,
    isLoading,
    mediaFiles,
    mediaUrls,
    handleMediaChange,
    handleMediaRemove,
    handleClose,
  } = useCustomExerciseForm({
    exerciseId,
    initialValues,
    imageUrl,
    videoUrl,
    onClose,
  });

  return (
    <Modal
      open={open}
      title={isEditing ? "Edit exercise" : "Add exercise"}
      width={800}
      okText={isEditing ? "Save changes" : "Create exercise"}
      onOk={() => void formik.submitForm()}
      onCancel={handleClose}
      confirmLoading={isLoading}
      cancelButtonProps={{ disabled: isLoading }}
      closable={!isLoading}
      keyboard={!isLoading}
      maskClosable={!isLoading}
      destroyOnHidden
    >
      <FormikProvider value={formik}>
        <div className="max-h-[65vh] overflow-y-auto pr-2">
          <Divider titlePlacement="left">
            Exercise media
          </Divider>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <CustomExerciseMediaField
              type="IMAGE"
              file={mediaFiles.image}
              existingUrl={mediaUrls.image}
              disabled={isLoading}
              onChange={(file) => {
                if (file) handleMediaChange("IMAGE", file);
              }}
              onRemove={() => handleMediaRemove("IMAGE")}
            />

            <CustomExerciseMediaField
              type="VIDEO"
              file={mediaFiles.video}
              existingUrl={mediaUrls.video}
              disabled={isLoading}
              onChange={(file) => {
                if (file) handleMediaChange("VIDEO", file);
              }}
              onRemove={() => handleMediaRemove("VIDEO")}
            />
          </div>

          <CustomExerciseForm
            disabled={isLoading}
            options={options}
          />
        </div>
      </FormikProvider>
    </Modal>
  );
};