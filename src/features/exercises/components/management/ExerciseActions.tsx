import { useState } from "react";
import { App, Button, Dropdown } from "antd";
import type { MenuProps } from "antd";

import { EllipsisVertical, Pencil, Trash2, Eye, EyeOff } from "lucide-react";

import { useExercisePermissions } from "../../hooks/useExercisePermissions";
import { useExerciseMutations } from "../../hooks/useExerciseMutations";

import { mapExerciseToForm } from "../../utils/mapExerciseToForm";
import { getExerciseMediaUrls } from "../../utils/getExerciseMediaUrls";

import { ExerciseModal } from "./ExerciseModal";
import type { ExerciseFormOptions } from "./ExerciseForm";

import type { ExerciseDetails } from "../../types/exercise.types";

interface ExerciseActionsProps {
  exercise: ExerciseDetails;
  options: ExerciseFormOptions;
  onDeleted?: () => void;
  onVisibilityChanged?: () => void;
  editDisabled?: boolean;
}

export const ExerciseActions = ({
  exercise,
  options,
  onDeleted,
  onVisibilityChanged,
  editDisabled,
}: ExerciseActionsProps) => {
  const { message, modal } = App.useApp();

  const [editOpen, setEditOpen] = useState(false);

  const { permissions } = useExercisePermissions(exercise);

  const scope = exercise.isCustom ? "CUSTOM" : "SYSTEM";

  const { deleteExercise, updateVisibility, isLoading } =
    useExerciseMutations(scope);

  if (!permissions?.canEdit) return null;

  const handleDelete = () => {
    modal.confirm({
      title: "Delete exercise?",
      content: "This exercise will be removed from the library.",
      okText: "Delete",
      okButtonProps: { danger: true },

      onOk: async () => {
        try {
          await deleteExercise(exercise.id).unwrap();

          message.success("Exercise deleted.");
          onDeleted?.();
        } catch (error) {
          message.error("Failed to delete exercise.");
          throw error;
        }
      },
    });
  };

  const handleVisibility = () => {
    const isActive = !exercise.isActive;

    modal.confirm({
      title: isActive ? "Restore exercise?" : "Hide exercise?",

      content: isActive
        ? "The exercise will be visible in the library."
        : "The exercise will be hidden from the library.",

      okText: isActive ? "Restore" : "Hide",

      onOk: async () => {
        try {
          await updateVisibility({
            id: exercise.id,
            isActive,
          }).unwrap();

          message.success(isActive ? "Exercise restored." : "Exercise hidden.");

          onVisibilityChanged?.();
        } catch (error) {
          message.error("Failed to update exercise visibility.");
          throw error;
        }
      },
    });
  };

  const items: MenuProps["items"] = [
    {
      key: "visibility",
      label: exercise.isActive ? "Hide exercise" : "Restore exercise",
      icon: exercise.isActive ? <EyeOff size={16} /> : <Eye size={16} />,
    },
    { type: "divider" },
    {
      key: "delete",
      label: "Delete exercise",
      icon: <Trash2 size={16} />,
      danger: true,
    },
  ];

  return (
    <div className="flex items-center gap-2">
      <Button
        shape="round"
        icon={<Pencil size={16} />}
        onClick={() => setEditOpen(true)}
        disabled={isLoading || editDisabled}
      >
        Edit exercise
      </Button>

      <Dropdown
        trigger={["click"]}
        placement="bottomRight"
        menu={{
          items,
          onClick: ({ key, domEvent }) => {
            domEvent.stopPropagation();

            if (key === "visibility") handleVisibility();
            if (key === "delete") handleDelete();
          },
        }}
      >
        <Button
          shape="circle"
          loading={isLoading}
          aria-label="Exercise actions"
          icon={<EllipsisVertical size={20} />}
        />
      </Dropdown>

      {editOpen && (
        <ExerciseModal
          open
          scope={scope}
          exerciseId={exercise.id}
          initialValues={mapExerciseToForm(exercise)}
          options={options}
          {...getExerciseMediaUrls(exercise.media)}
          onClose={() => setEditOpen(false)}
        />
      )}
    </div>
  );
};
