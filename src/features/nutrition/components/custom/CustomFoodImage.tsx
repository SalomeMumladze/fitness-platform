import { useRef } from "react";

import { App, Button, Dropdown, Upload, Spin, Image } from "antd";

import type { UploadProps } from "antd";

import ImgCrop from "antd-img-crop";

import { Camera, ImagePlus, ImageIcon, Trash2 } from "lucide-react";

import { useCustomFoodImage } from "../../hooks/useCustomFoodImage";

interface CustomFoodImageProps {
  foodId: string;
  imageUrl: string | null;
  name: string;
  isCustom: boolean;
}

export const CustomFoodImage = ({
  foodId,
  imageUrl,
  name,
  isCustom,
}: CustomFoodImageProps) => {
  const { modal } = App.useApp();

  const uploadTriggerRef = useRef<HTMLButtonElement>(null);

  const { upload, remove, validateImage, isLoading } =
    useCustomFoodImage(foodId);

  const handleUpload: UploadProps["customRequest"] = async ({
    file,
    onSuccess,
    onError,
  }) => {
    try {
      const result = await upload(file as File);

      onSuccess?.(result);
    } catch (error) {
      onError?.(
        error instanceof Error ? error : new Error("Image upload failed."),
      );
    }
  };

  const handleRemove = () => {
    modal.confirm({
      title: "Remove food image?",
      content: "The current food image will be removed.",
      okText: "Remove",
      cancelText: "Cancel",
      okButtonProps: { danger: true },

      onOk: async () => {
        await remove();
      },
    });
  };

  return (
    <div className="relative overflow-hidden rounded-xl bg-gray-50">
      <Spin spinning={isLoading}>
        <div className="aspect-video w-full">
          {imageUrl ? (
            <Image
              key={imageUrl}
              src={imageUrl}
              alt={name}
              width="100%"
              height="100%"
              className="object-cover"
              classNames={{
                root: "h-full w-full",
              }}
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-gray-400">
              <ImageIcon size={48} strokeWidth={1.5} />

              <span className="text-sm">No image available</span>
            </div>
          )}
        </div>
      </Spin>

      {isCustom && (
        <>
          <div className="absolute right-3 top-3 z-10">
            <Dropdown
              trigger={["click"]}
              disabled={isLoading}
              menu={{
                items: [
                  {
                    key: "upload",

                    label: imageUrl ? "Change photo" : "Upload photo",

                    icon: <ImagePlus size={16} />,

                    onClick: () => uploadTriggerRef.current?.click(),
                  },

                  ...(imageUrl
                    ? [
                        {
                          key: "remove",
                          label: "Remove photo",
                          icon: <Trash2 size={16} />,
                          danger: true,
                          onClick: handleRemove,
                        },
                      ]
                    : []),
                ],
              }}
            >
              <Button
                shape="circle"
                size="large"
                loading={isLoading}
                aria-label="Manage food image"
                icon={<Camera size={20} />}
              />
            </Dropdown>
          </div>

          <div className="hidden">
            <ImgCrop
              aspect={1}
              rotationSlider
              zoomSlider
              showGrid
              quality={0.9}
              minZoom={1}
              maxZoom={4}
              modalTitle="Edit food photo"
              modalOk="Save photo"
              modalCancel="Cancel"
              beforeCrop={validateImage}
            >
              <Upload
                accept="image/jpeg,image/png,image/webp"
                showUploadList={false}
                maxCount={1}
                disabled={isLoading}
                customRequest={handleUpload}
              >
                <button ref={uploadTriggerRef} type="button" tabIndex={-1}>
                  Upload image
                </button>
              </Upload>
            </ImgCrop>
          </div>
        </>
      )}
    </div>
  );
};
