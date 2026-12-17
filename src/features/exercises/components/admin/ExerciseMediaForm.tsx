import { Alert, App, Button, Form } from "antd";
import { useFormik } from "formik";
import { Upload } from "lucide-react";

import { useUploadExerciseMediaMutation } from "../../api/exercisesApi";

import type { ExerciseMediaFormValues } from "../../types/exercise-media.types";

import { ExerciseImageUpload } from "./ExerciseImageUpload";
import { ExerciseVideoUpload } from "./ExerciseVideoUpload";

interface ExerciseMediaFormProps {
  exerciseId: string;
  onSuccess: () => void;
  onCancel: () => void;
}

const INITIAL_VALUES: ExerciseMediaFormValues = {
  thumbnail: [],
  video: [],
};

export const ExerciseMediaForm = ({
  exerciseId,
  onSuccess,
  onCancel,
}: ExerciseMediaFormProps) => {
  const { message } = App.useApp();

  const [uploadMedia, { isLoading }] = useUploadExerciseMediaMutation();

  const formik = useFormik<ExerciseMediaFormValues>({
    initialValues: INITIAL_VALUES,

    onSubmit: async (values, { resetForm, setStatus }) => {
      const thumbnail = values.thumbnail[0]?.originFileObj;
      const video = values.video[0]?.originFileObj;

      if (!thumbnail || !video) {
        setStatus("Thumbnail and video are required.");
        return;
      }

      setStatus(undefined);

      const formData = new FormData();

      formData.append("thumbnail", thumbnail);
      formData.append("video", video);

      try {
        await uploadMedia({
          exerciseId,
          formData,
        }).unwrap();

        message.success("Exercise media uploaded successfully.");

        resetForm();
        onSuccess();
      } catch {
        setStatus("Failed to upload exercise media. Please try again.");
      }
    },
  });

  const isUploading = isLoading || formik.isSubmitting;

  const canSubmit = Boolean(
    formik.values.thumbnail[0]?.originFileObj &&
    formik.values.video[0]?.originFileObj,
  );

  return (
    <Form layout="vertical" onFinish={() => formik.handleSubmit()}>
      {formik.status && (
        <Alert type="error" showIcon title={formik.status} className="mb-4" />
      )}

      <Form.Item
        label="Exercise thumbnail"
        required
        extra="JPEG, PNG or WebP · Maximum 10 MB"
      >
        <ExerciseImageUpload
          value={formik.values.thumbnail}
          disabled={isUploading}
          onChange={(files) => formik.setFieldValue("thumbnail", files)}
        />
      </Form.Item>

      <Form.Item label="Demonstration video" required>
        <ExerciseVideoUpload
          value={formik.values.video}
          disabled={isUploading}
          onChange={(files) => formik.setFieldValue("video", files)}
        />
      </Form.Item>

      <div className="flex justify-end gap-2">
        <Button disabled={isUploading} onClick={onCancel}>
          Cancel
        </Button>

        <Button
          type="primary"
          htmlType="submit"
          icon={<Upload size={16} />}
          loading={isUploading}
          disabled={!canSubmit}
        >
          Upload media
        </Button>
      </div>
    </Form>
  );
};
