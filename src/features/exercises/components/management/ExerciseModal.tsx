import { Divider, Modal } from "antd";
import { FormikProvider } from "formik";

import { useExerciseForm } from "../../hooks/useExerciseForm";

import { ExerciseForm, type ExerciseFormOptions } from "./ExerciseForm";

import { ExerciseMediaField } from "./ExerciseMediaField";

import type { ExerciseFormValues } from "../../types/exercise-form.types";
import type { ExerciseScope } from "../../types/exercise-management.types";

interface ExerciseModalProps {
  open: boolean;
  scope: ExerciseScope;
  onClose: () => void;
  exerciseId?: string;
  initialValues?: ExerciseFormValues;
  imageUrl?: string | null;
  videoUrl?: string | null;
  options: ExerciseFormOptions;
}

export const ExerciseModal = ({
  open,
  scope,
  onClose,
  exerciseId,
  initialValues,
  imageUrl,
  videoUrl,
  options,
}: ExerciseModalProps) => {
  const {
    formik,
    isEditing,
    isLoading,
    mediaFiles,
    mediaUrls,
    handleMediaChange,
    handleMediaRemove,
    handleClose,
  } = useExerciseForm({
    scope,
    exerciseId,
    initialValues,
    imageUrl,
    videoUrl,
    onClose,
  });

  const scopeLabel = scope === "SYSTEM" ? "system" : "custom";

  return (
    <Modal
      open={open}
      title={`${isEditing ? "Edit" : "Add"} ${scopeLabel} exercise`}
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
          <Divider titlePlacement="left">Exercise media</Divider>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <ExerciseMediaField
              type="IMAGE"
              file={mediaFiles.image}
              existingUrl={mediaUrls.image}
              disabled={isLoading}
              onChange={(file) => {
                if (file) handleMediaChange("IMAGE", file);
              }}
              onRemove={() => handleMediaRemove("IMAGE")}
            />

            <ExerciseMediaField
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

          <ExerciseForm disabled={isLoading} options={options} />
        </div>
      </FormikProvider>
    </Modal>
  );
};
