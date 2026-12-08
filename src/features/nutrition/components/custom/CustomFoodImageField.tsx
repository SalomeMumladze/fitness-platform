import { useEffect, useState } from "react";
import { App, Button, Upload } from "antd";
import ImgCrop from "antd-img-crop";
import { ImagePlus, Trash2 } from "lucide-react";

interface CustomFoodImageFieldProps {
  imageUrl: string | null;
  file: File | null;
  removed: boolean;
  disabled?: boolean;
  onChange: (file: File | null) => void;
  onRemove: () => void;
}

export const CustomFoodImageField = ({
  imageUrl,
  file,
  removed,
  disabled,
  onChange,
  onRemove,
}: CustomFoodImageFieldProps) => {
  const { message } = App.useApp();

  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }

    const url = URL.createObjectURL(file);

    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  const src = file ? preview : removed ? null : imageUrl;

  const validateImage = (file: File) => {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      message.error("Only JPEG, PNG and WEBP images are allowed.");
      return false;
    }

    if (file.size > 5 * 1024 * 1024) {
      message.error("Image must be smaller than 5 MB.");
      return false;
    }

    return true;
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex size-40 items-center justify-center overflow-hidden rounded-xl border border-dashed border-gray-300 bg-gray-50">
        {src ? (
          <img
            src={src}
            alt="Food preview"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-gray-400">
            <ImagePlus size={32} strokeWidth={1.5} />
            <span className="text-sm">Food photo</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <ImgCrop
          aspect={1}
          rotationSlider
          zoomSlider
          showGrid
          quality={0.9}
          beforeCrop={validateImage}
          modalTitle="Edit food photo"
        >
          <Upload
            accept="image/jpeg,image/png,image/webp"
            showUploadList={false}
            disabled={disabled}
            beforeUpload={(file) => {
              if (validateImage(file)) {
                onChange(file);
              }

              return Upload.LIST_IGNORE;
            }}
          >
            <Button disabled={disabled} icon={<ImagePlus size={16} />}>
              {src ? "Change photo" : "Upload photo"}
            </Button>
          </Upload>
        </ImgCrop>

        {src && (
          <Button
            danger
            disabled={disabled}
            icon={<Trash2 size={16} />}
            aria-label="Remove food photo"
            onClick={onRemove}
          />
        )}
      </div>

      <span className="text-xs text-gray-400">
        JPEG, PNG or WEBP · Max 5 MB
      </span>
    </div>
  );
};
