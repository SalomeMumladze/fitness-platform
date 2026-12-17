import type { UploadFile } from "antd";

export interface ExerciseMediaFormValues {
  thumbnail: UploadFile[];
  video: UploadFile[];
}

export interface UploadExerciseMediaParams {
  exerciseId: string;
  formData: FormData;
}