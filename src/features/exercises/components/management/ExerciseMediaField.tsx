import { useEffect, useState } from "react";
import { App, Button, Tooltip, Upload, theme } from "antd";
import { ImagePlus, Video, Trash2, RefreshCw } from "lucide-react";

import { EXERCISE_MEDIA_CONFIG } from "../../constants/exercise-media.constants";

import type { CustomExerciseMediaType } from "../../types/custom-exercise.types";

interface ExerciseMediaFieldProps {
  type: CustomExerciseMediaType;
  file: File | null;
  existingUrl?: string | null;
  disabled?: boolean;
  onChange: (file: File | null) => void;
  onRemove: () => void;
}

export const ExerciseMediaField = ({
  type,
  file,
  existingUrl,
  disabled,
  onChange,
  onRemove,
}: ExerciseMediaFieldProps) => {
  const { message } = App.useApp();
  const { token } = theme.useToken();

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const config = EXERCISE_MEDIA_CONFIG[type];
  const isImage = type === "IMAGE";
  const label = isImage ? "image" : "video";
  const Icon = isImage ? ImagePlus : Video;
  const src = file ? previewUrl : existingUrl;
  const maxSize = config.MAX_SIZE / (1024 * 1024);
  const formats = isImage ? "JPG, PNG, WEBP" : "MP4";

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  const uploadProps = {
    accept: config.ACCEPT,
    disabled,
    showUploadList: false,
    beforeUpload: (selectedFile: File) => {
      if (!(config.TYPES as readonly string[]).includes(selectedFile.type)) {
        message.error(`Allowed formats: ${formats}`);
      } else if (selectedFile.size > config.MAX_SIZE) {
        message.error(`Maximum file size: ${maxSize} MB`);
      } else {
        onChange(selectedFile);
      }

      return Upload.LIST_IGNORE;
    },
  };

  return (
    <div className="min-w-0 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">Exercise {label}</span>
        <span className="text-xs text-gray-400">Optional</span>
      </div>

      {src ? (
        <div
          className="overflow-hidden rounded-xl border"
          style={{ borderColor: token.colorBorderSecondary }}
        >
          <div
            className="relative h-44"
            style={{ backgroundColor: token.colorFillQuaternary }}
          >
            {isImage ? (
              <img
                src={src}
                alt="Exercise preview"
                className="size-full object-contain"
              />
            ) : (
              <video
                src={src}
                controls
                playsInline
                preload="metadata"
                className="size-full object-contain"
              />
            )}
          </div>

          <div className="flex items-center gap-3 p-3">
            <Icon size={20} className="shrink-0 text-gray-400" />

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium">
                {file?.name ?? `Current ${label}`}
              </p>

              <p className="text-xs text-gray-400">
                {file
                  ? `${(file.size / 1048576).toFixed(2)} MB`
                  : "Uploaded file"}
              </p>
            </div>

            <Upload {...uploadProps}>
              <Tooltip title="Replace file">
                <Button
                  type="text"
                  shape="circle"
                  disabled={disabled}
                  aria-label={`Replace ${label}`}
                  icon={<RefreshCw size={16} />}
                />
              </Tooltip>
            </Upload>

            <Tooltip title="Remove file">
              <Button
                type="text"
                shape="circle"
                danger
                disabled={disabled}
                aria-label={`Remove ${label}`}
                icon={<Trash2 size={16} />}
                onClick={onRemove}
              />
            </Tooltip>
          </div>
        </div>
      ) : (
        <Upload.Dragger {...uploadProps}>
          <div className="flex h-44 flex-col items-center justify-center gap-3">
            <div
              className="flex size-12 items-center justify-center rounded-xl"
              style={{ backgroundColor: token.colorFillSecondary }}
            >
              <Icon size={24} strokeWidth={1.5} />
            </div>

            <div>
              <p className="text-sm font-medium">Upload {label}</p>
              <p className="text-xs text-gray-500">
                Click or drag and drop
              </p>
            </div>

            <span className="text-xs text-gray-400">
              {formats} · Max {maxSize} MB
            </span>
          </div>
        </Upload.Dragger>
      )}
    </div>
  );
};