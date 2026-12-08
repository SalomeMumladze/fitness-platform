import { useRef } from "react";

import { Avatar, Button, Dropdown, Upload, Spin, App } from "antd";

import type { UploadProps, MenuProps } from "antd";

import ImgCrop from "antd-img-crop";

import { Camera, Trash2, UserRound, ImagePlus } from "lucide-react";

import {
  useUploadAvatarMutation,
  useRemoveAvatarMutation,
} from "../api/avatar.api";

interface ProfileAvatarProps {
  avatarUrl: string | null;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const ProfileAvatar = ({ avatarUrl }: ProfileAvatarProps) => {
  const uploadRef = useRef<HTMLButtonElement>(null);

  const { message, modal } = App.useApp();

  const [uploadAvatar, { isLoading: isUploading }] = useUploadAvatarMutation();

  const [removeAvatar, { isLoading: isRemoving }] = useRemoveAvatarMutation();

  const isLoading = isUploading || isRemoving;

  const validateImage = (file: File) => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      message.error("Only JPG, PNG and WEBP are supported.");
      return false;
    }

    if (file.size > MAX_FILE_SIZE) {
      message.error("Image must not exceed 5 MB.");
      return false;
    }

    return true;
  };

  const handleUpload: UploadProps["beforeUpload"] = async (file) => {
    if (!validateImage(file)) {
      return Upload.LIST_IGNORE;
    }

    try {
      await uploadAvatar(file).unwrap();
      message.success("Profile photo updated.");
    } catch {
      message.error("Unable to upload profile photo.");
    }

    return Upload.LIST_IGNORE;
  };

  const handleRemove = () => {
    modal.confirm({
      title: "Remove profile photo?",
      content: "Your current profile photo will be removed.",
      okText: "Remove",
      okButtonProps: { danger: true },

      onOk: async () => {
        try {
          await removeAvatar().unwrap();
          message.success("Profile photo removed.");
        } catch (error) {
          message.error("Unable to remove profile photo.");
          throw error;
        }
      },
    });
  };

  const menuItems: MenuProps["items"] = [
    {
      key: "upload",
      icon: <ImagePlus size={16} />,
      label: avatarUrl ? "Change photo" : "Upload photo",
      onClick: () => uploadRef.current?.click(),
    },

    ...(avatarUrl
      ? [
          { type: "divider" as const },
          {
            key: "remove",
            icon: <Trash2 size={16} />,
            label: "Remove photo",
            danger: true,
            onClick: handleRemove,
          },
        ]
      : []),
  ];

  return (
    <div className="relative inline-flex shrink-0">
      <Spin spinning={isLoading}>
        <Avatar
          size={104}
          src={avatarUrl}
          icon={<UserRound size={42} />}
          className="bg-slate-100! text-slate-500!"
        />
      </Spin>

      <div className="hidden">
        <ImgCrop
          aspect={1}
          cropShape="round"
          rotationSlider
          zoomSlider
          showReset
          showGrid
          quality={0.9}
          minZoom={1}
          maxZoom={4}
          modalTitle="Edit profile photo"
          modalOk="Save photo"
          modalCancel="Cancel"
          modalWidth={480}
          beforeCrop={validateImage}
        >
          <Upload
            accept=".jpg,.jpeg,.png,.webp"
            showUploadList={false}
            beforeUpload={handleUpload}
            disabled={isLoading}
          >
            <button ref={uploadRef} type="button">
              Upload photo
            </button>
          </Upload>
        </ImgCrop>
      </div>

      <Dropdown
        trigger={["click"]}
        placement="bottomRight"
        disabled={isLoading}
        menu={{ items: menuItems }}
      >
        <Button
          type="primary"
          shape="circle"
          icon={<Camera size={16} />}
          disabled={isLoading}
          aria-label="Manage profile photo"
          className="absolute! right-0 bottom-0 shadow-md"
        />
      </Dropdown>
    </div>
  );
};
