import { useEffect, useState } from "react";
import { App, Upload } from "antd";

import type { UploadFile, UploadProps } from "antd";

import { Video } from "lucide-react";

import {
  EXERCISE_MEDIA_CONFIG,
} from "../../constants/exercise-media.constants";

interface ExerciseVideoUploadProps {
  value: UploadFile[];
  onChange: (files: UploadFile[]) => void;
  disabled?: boolean;
}

const CONFIG = EXERCISE_MEDIA_CONFIG.VIDEO;

export const ExerciseVideoUpload = ({
  value,
  onChange,
  disabled = false,
}: ExerciseVideoUploadProps) => {
  const { message } = App.useApp();

  const [previewUrl, setPreviewUrl] = useState<string | null>(
    null,
  );

  const file = value[0]?.originFileObj;

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(file);

    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  const beforeUpload: UploadProps["beforeUpload"] = (file) => {
    if (file.type !== "video/mp4") {
      message.error("Only MP4 videos are supported.");
      return Upload.LIST_IGNORE;
    }

    if (!file.size || file.size > CONFIG.MAX_SIZE) {
      message.error("Video must not exceed 50 MB.");
      return Upload.LIST_IGNORE;
    }

    return false;
  };

  return (
    <div className="space-y-3">
      <Upload.Dragger
        accept={CONFIG.ACCEPT}
        fileList={value}
        maxCount={1}
        disabled={disabled}
        beforeUpload={beforeUpload}
        onChange={({ fileList }) =>
          onChange(fileList.slice(-1))
        }
      >
        <div className="flex flex-col items-center gap-2 py-4">
          <Video size={28} />

          <p className="font-medium">
            Click or drag video to upload
          </p>

          <p className="text-xs text-gray-500">
            MP4 · Maximum 50 MB
          </p>
        </div>
      </Upload.Dragger>

      {previewUrl && (
        <video
          key={previewUrl}
          src={previewUrl}
          controls
          playsInline
          preload="metadata"
          className="
            aspect-video w-full rounded-xl
            bg-black object-contain
          "
        />
      )}
    </div>
  );
};