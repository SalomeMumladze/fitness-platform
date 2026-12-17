import { App, Upload } from "antd";
import type { UploadFile, UploadProps } from "antd";

import ImgCrop from "antd-img-crop";
import { ImagePlus } from "lucide-react";

import { EXERCISE_MEDIA_CONFIG } from "../../constants/exercise-media.constants";

interface ExerciseImageUploadProps {
  value: UploadFile[];
  onChange: (files: UploadFile[]) => void;
  disabled?: boolean;
}

const CONFIG = EXERCISE_MEDIA_CONFIG.IMAGE;

export const ExerciseImageUpload = ({
  value,
  onChange,
  disabled = false,
}: ExerciseImageUploadProps) => {
  const { message } = App.useApp();

  const validateFile = (file: File): boolean => {
    if (!CONFIG.TYPES.some((type) => type === file.type)) {
      message.error("Only JPEG, PNG and WebP images are supported.");
      return false;
    }

    if (!file.size || file.size > CONFIG.MAX_SIZE) {
      message.error("Image must not exceed 10 MB.");
      return false;
    }

    return true;
  };

  const beforeUpload: UploadProps["beforeUpload"] = (file) =>
    validateFile(file) ? false : Upload.LIST_IGNORE;

  return (
    <ImgCrop
      aspect={CONFIG.ASPECT_RATIO}
      quality={CONFIG.QUALITY}
      rotationSlider
      showGrid
      beforeCrop={validateFile}
      modalTitle="Crop thumbnail"
    >
      <Upload
        accept={CONFIG.ACCEPT}
        listType="picture-card"
        fileList={value}
        maxCount={1}
        disabled={disabled}
        beforeUpload={beforeUpload}
        onChange={({ fileList }) => onChange(fileList.slice(-1))}
        showUploadList={{
          showPreviewIcon: false,
        }}
      >
        {!value.length && (
          <div className="flex flex-col items-center gap-2">
            <ImagePlus size={24} />
            <span>Upload image</span>
          </div>
        )}
      </Upload>
    </ImgCrop>
  );
};
