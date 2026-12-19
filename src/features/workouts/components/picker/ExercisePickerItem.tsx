import { Checkbox, Typography, theme } from "antd";
import { Dumbbell } from "lucide-react";

import { EXERCISE_PICKER_ITEM_HEIGHT } from "@/features/workouts/types/exercise-picker.constants";

import type { ExerciseListItem } from "@/features/exercises/types/exercise.types";

interface ExercisePickerItemProps {
  exercise: ExerciseListItem;
  checked: boolean;
  disabled: boolean;
  onToggle: (exercise: ExerciseListItem) => void;
}

export function ExercisePickerItem({
  exercise,
  checked,
  disabled,
  onToggle,
}: ExercisePickerItemProps) {
  const { token } = theme.useToken();

  const muscles = exercise.primaryMuscles.map(({ name }) => name).join(", ");

  const equipment = exercise.equipment.map(({ name }) => name).join(", ");

  const subtitle = [muscles, equipment].filter(Boolean).join(" · ");

  return (
    <div className="pb-2 pr-2" style={{ height: EXERCISE_PICKER_ITEM_HEIGHT }}>
      <label
        className={`
          group flex h-full w-full items-center gap-3
          rounded-xl border p-2.5
          transition-colors duration-150
          ${
            disabled
              ? "cursor-not-allowed opacity-50"
              : "cursor-pointer hover:bg-gray-50 "
          }
        `}
        style={{
          borderColor: checked
            ? token.colorPrimary
            : token.colorBorderSecondary,
          backgroundColor: checked ? token.colorPrimaryBg : undefined,
        }}
      >
        <div
          className="
            flex size-14 shrink-0 items-center
            justify-center overflow-hidden rounded-lg
          "
          style={{
            backgroundColor: token.colorFillTertiary,
          }}
        >
          {exercise.thumbnailUrl ? (
            <img
              src={exercise.thumbnailUrl}
              alt={exercise.name}
              loading="lazy"
              className="size-full object-contain"
            />
          ) : (
            <Dumbbell
              size={24}
              strokeWidth={1.5}
              color={token.colorTextTertiary}
            />
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <Typography.Text
            strong
            ellipsis={{ tooltip: exercise.name }}
            className="!text-sm"
          >
            {exercise.name}
          </Typography.Text>

          <Typography.Text
            type="secondary"
            ellipsis={{ tooltip: subtitle }}
            className="!text-xs"
          >
            {subtitle || "Exercise"}
          </Typography.Text>
        </div>

        <Checkbox
          checked={checked}
          disabled={disabled}
          onChange={() => onToggle(exercise)}
          aria-label={`Select ${exercise.name}`}
          className="!m-0 shrink-0"
        />
      </label>
    </div>
  );
}
