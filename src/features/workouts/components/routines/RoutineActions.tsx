import { App, Button, Dropdown } from "antd";
import { useNavigate, generatePath } from "react-router-dom";

import { Ellipsis, Pencil, Copy, Trash2 } from "lucide-react";

import type { MenuProps } from "antd";

import { PATHS } from "@/router/path";
import { useLanguage } from "@/features/language/hooks/useLanguage";

import { useRoutineMutations } from "../../hooks/useRoutineMutations";

import type { WorkoutRoutine } from "../../types/routine.types";

interface RoutineActionsProps {
  routine: WorkoutRoutine;
  onDeleted?: () => void;
}

export function RoutineActions({ routine, onDeleted }: RoutineActionsProps) {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { message, modal } = App.useApp();

  const { deleteRoutine, duplicateRoutine, isLoading } = useRoutineMutations();

  const handleDuplicate = async () => {
    try {
      await duplicateRoutine({
        id: routine.id,
        language,
      }).unwrap();

      message.success("Routine duplicated.");
    } catch {
      message.error("Failed to duplicate routine.");
    }
  };

  const handleDelete = () => {
    modal.confirm({
      title: "Delete routine?",
      content: `Are you sure you want to delete "${routine.name}"?`,
      okText: "Delete",
      cancelText: "Cancel",
      okButtonProps: { danger: true },

      onOk: async () => {
        try {
          await deleteRoutine(routine.id).unwrap();

          message.success("Routine deleted.");
          onDeleted?.();
        } catch (error) {
          message.error("Failed to delete routine.");
          throw error;
        }
      },
    });
  };

  const items: MenuProps["items"] = [
    {
      key: "edit",
      label: "Edit routine",
      icon: <Pencil size={15} />,
    },
    {
      key: "duplicate",
      label: "Duplicate",
      icon: <Copy size={15} />,
    },
    {
      type: "divider",
    },
    {
      key: "delete",
      label: "Delete routine",
      icon: <Trash2 size={15} />,
      danger: true,
    },
  ];

  const onClick: MenuProps["onClick"] = ({ key, domEvent }) => {
    domEvent.stopPropagation();

    switch (key) {
      case "edit":
        navigate(
          generatePath(PATHS.APP.ROUTINE_EDIT, {
            id: routine.id,
          }),
        );
        break;

      case "duplicate":
        void handleDuplicate();
        break;

      case "delete":
        handleDelete();
        break;
    }
  };

  return (
    <Dropdown
      trigger={["click"]}
      placement="bottomRight"
      disabled={isLoading}
      menu={{ items, onClick }}
    >
      <Button
        type="text"
        loading={isLoading}
        aria-label="Routine actions"
        icon={<Ellipsis size={20} />}
        onClick={(event) => event.stopPropagation()}
      />
    </Dropdown>
  );
}
