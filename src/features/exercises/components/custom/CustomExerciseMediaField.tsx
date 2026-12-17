import { useEffect, useState } from "react";
import { App, Button, Upload } from "antd";
import { ImagePlus, Video, Trash2, UploadCloud } from "lucide-react";

import { EXERCISE_MEDIA_CONFIG } from "../../constants/exercise-media.constants";

import type { CustomExerciseMediaType } from "../../types/custom-exercise.types";

interface CustomExerciseMediaFieldProps {
  type: CustomExerciseMediaType;
  file: File | null;
  existingUrl?: string | null;
  disabled?: boolean;
  onChange: (file: File | null) => void;
  onRemove: () => void;
}

export const CustomExerciseMediaField = ({
  type,
  file,
  existingUrl,
  disabled,
  onChange,
  onRemove,
}: CustomExerciseMediaFieldProps) => {
  const { message } = App.useApp();

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const config = EXERCISE_MEDIA_CONFIG[type];
  const isImage = type === "IMAGE";

  const maxSizeMB = config.MAX_SIZE / (1024 * 1024);
  const formats = isImage ? "JPG, PNG, WEBP" : "MP4";

  const src = file ? previewUrl : existingUrl;

  // Create and release local media preview.
  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(file);

    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  return (
    <div className="min-w-0 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">
          {isImage ? "Exercise image" : "Exercise video"}
        </span>

        {src && (
          <Button
            type="text"
            danger
            size="small"
            disabled={disabled}
            icon={<Trash2 size={16} />}
            onClick={onRemove}
            aria-label={`Remove ${type.toLowerCase()}`}
          />
        )}
      </div>

      {src && (
        <div className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50">
          {isImage ? (
            <img
              src={src}
              alt="Exercise preview"
              className="aspect-square w-full object-contain"
            />
          ) : (
            <video
              src={src}
              controls
              playsInline
              preload="metadata"
              className="aspect-square w-full object-contain"
            />
          )}
        </div>
      )}

      <Upload.Dragger
        accept={config.ACCEPT}
        disabled={disabled}
        multiple={false}
        maxCount={1}
        showUploadList={false}
        beforeUpload={(selectedFile) => {
          const allowedTypes: readonly string[] = config.TYPES;

          // Validate file format.
          if (!allowedTypes.includes(selectedFile.type)) {
            message.error(`Allowed formats: ${formats}`);

            return Upload.LIST_IGNORE;
          }

          // Validate file size.
          if (selectedFile.size > config.MAX_SIZE) {
            message.error(`Maximum file size: ${maxSizeMB} MB`);

            return Upload.LIST_IGNORE;
          }

          // Store the file until form submission.
          onChange(selectedFile);

          return Upload.LIST_IGNORE;
        }}
      >
        <div className="flex flex-col items-center gap-2 px-2 py-4">
          {src ? (
            <UploadCloud size={24} className="text-neutral-500" />
          ) : isImage ? (
            <ImagePlus size={28} className="text-neutral-400" />
          ) : (
            <Video size={28} className="text-neutral-400" />
          )}

          <span className="text-sm font-medium">
            {src
              ? "Replace file"
              : `Click or drag ${isImage ? "image" : "video"}`}
          </span>

          <span className="text-xs text-neutral-500">
            {formats} · Max {maxSizeMB} MB
          </span>
        </div>
      </Upload.Dragger>
    </div>
  );
};
