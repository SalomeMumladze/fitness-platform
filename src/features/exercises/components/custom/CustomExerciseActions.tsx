import { useState } from "react";
import { App, Button, Dropdown } from "antd";
import type { MenuProps } from "antd";

import { EllipsisVertical, Pencil, Trash2 } from "lucide-react";

import { useDeleteCustomExerciseMutation } from "../../api/customExerciseApi";

import { CustomExerciseModal } from "./CustomExerciseModal";
import type { CustomExerciseFormOptions } from "./CustomExerciseForm";

import type { CustomExerciseValues } from "../../types/custom-exercise.types";

interface CustomExerciseActionsProps {
  exerciseId: string;
  isCustom: boolean;
  initialValues: CustomExerciseValues;
  imageUrl?: string | null;
  videoUrl?: string | null;
  options: CustomExerciseFormOptions;
  onDeleted?: () => void;
}

export const CustomExerciseActions = ({
  exerciseId,
  isCustom,
  initialValues,
  imageUrl,
  videoUrl,
  options,
  onDeleted,
}: CustomExerciseActionsProps) => {
  const { message, modal } = App.useApp();

  const [editOpen, setEditOpen] = useState(false);

  const [deleteExercise, { isLoading }] =
    useDeleteCustomExerciseMutation();

  if (!isCustom) return null;

  const handleDelete = () => {
    modal.confirm({
      title: "Delete exercise?",
      content: "This exercise will be removed from your library.",
      okText: "Delete",
      okButtonProps: { danger: true },

      onOk: async () => {
        try {
          await deleteExercise(exerciseId).unwrap();

          message.success("Exercise deleted.");
          onDeleted?.();
        } catch (error) {
          message.error("Failed to delete exercise.");
          throw error;
        }
      },
    });
  };

  const items: MenuProps["items"] = [
    {
      key: "edit",
      label: "Edit exercise",
      icon: <Pencil size={16} />,
    },
    {
      key: "delete",
      label: "Delete exercise",
      icon: <Trash2 size={16} />,
      danger: true,
    },
  ];

  return (
    <>
      <Dropdown
        trigger={["click"]}
        menu={{
          items,
          onClick: ({ key, domEvent }) => {
            domEvent.stopPropagation();

            if (key === "edit") setEditOpen(true);
            if (key === "delete") handleDelete();
          },
        }}
      >
        <Button
          type="text"
          shape="circle"
          loading={isLoading}
          aria-label="Exercise actions"
          icon={<EllipsisVertical size={20} />}
          onClick={(event) => event.stopPropagation()}
        />
      </Dropdown>

      {editOpen && (
        <CustomExerciseModal
          open={editOpen}
          exerciseId={exerciseId}
          initialValues={initialValues}
          imageUrl={imageUrl}
          videoUrl={videoUrl}
          options={options}
          onClose={() => setEditOpen(false)}
        />
      )}
    </>
  );
};