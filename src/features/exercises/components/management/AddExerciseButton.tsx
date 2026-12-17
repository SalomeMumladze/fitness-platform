import { Button, Dropdown } from "antd";
import { Plus, ChevronDown, Dumbbell, UserRound } from "lucide-react";

import { useExercisePermissions } from "../../hooks/useExercisePermissions";

import type { ExerciseScope } from "../../types/exercise-management.types";

interface AddExerciseButtonProps {
  loading?: boolean;
  disabled?: boolean;
  onSelect: (scope: ExerciseScope) => void;
}

export const AddExerciseButton = ({
  loading,
  disabled,
  onSelect,
}: AddExerciseButtonProps) => {
  const { canCreateSystem, canCreateCustom } = useExercisePermissions();

  if (!canCreateCustom) return null;

  if (!canCreateSystem) {
    return (
      <Button
        type="primary"
        icon={<Plus size={18} />}
        loading={loading}
        disabled={disabled}
        onClick={() => onSelect("CUSTOM")}
      >
        Add Exercise
      </Button>
    );
  }

  return (
    <Dropdown
      trigger={["click"]}
      disabled={disabled || loading}
      menu={{
        items: [
          {
            key: "SYSTEM",
            label: "System exercise",
            icon: <Dumbbell size={16} />,
          },
          {
            key: "CUSTOM",
            label: "Custom exercise",
            icon: <UserRound size={16} />,
          },
        ],
        onClick: ({ key }) => {
          if (key === "SYSTEM" || key === "CUSTOM") {
            onSelect(key);
          }
        },
      }}
    >
      <Button type="primary" loading={loading} icon={<Plus size={18} />}>
        Add Exercise
        <ChevronDown size={16} />
      </Button>
    </Dropdown>
  );
};
