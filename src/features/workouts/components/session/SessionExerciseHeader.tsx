import type { ReactNode } from "react";
import { Button, Dropdown, Select, Typography } from "antd";
import { Dumbbell, Ellipsis, Timer, Trash2 } from "lucide-react";

import type { SessionExercise } from "@/features/workouts/types/session.types";

interface SessionExerciseHeaderProps {
  exercise: SessionExercise;
  disabled?: boolean;
  onRestChange: (seconds: number) => void;
  onRemove: () => void;
  dragHandle?: ReactNode;
}

const REST_OPTIONS = [
  { label: "Off", value: 0 },
  { label: "15 sec", value: 15 },
  { label: "30 sec", value: 30 },
  { label: "45 sec", value: 45 },
  { label: "60 sec", value: 60 },
  { label: "90 sec", value: 90 },
  { label: "2 min", value: 120 },
  { label: "3 min", value: 180 },
  { label: "4 min", value: 240 },
  { label: "5 min", value: 300 },
];

export const SessionExerciseHeader = ({
  exercise,
  disabled,
  onRestChange,
  onRemove,
  dragHandle,
}: SessionExerciseHeaderProps) => {
  const completedSets = exercise.sets.filter((set) => set.isCompleted).length;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        {dragHandle}
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-neutral-800">
          <Dumbbell size={22} />
        </div>

        <div className="min-w-0 flex-1">
          <Typography.Text strong ellipsis className="block !text-base">
            {exercise.exerciseName}
          </Typography.Text>

          <Typography.Text type="secondary" className="!text-xs">
            {completedSets} / {exercise.sets.length} sets completed
          </Typography.Text>
        </div>

        <Dropdown
          trigger={["click"]}
          disabled={disabled}
          menu={{
            items: [
              {
                key: "remove",
                label: "Remove exercise",
                icon: <Trash2 size={16} />,
                danger: true,
              },
            ],
            onClick: ({ key }) => {
              if (key === "remove") onRemove();
            },
          }}
        >
          <Button
            type="text"
            icon={<Ellipsis size={20} />}
            disabled={disabled}
            aria-label="Exercise actions"
          />
        </Dropdown>
      </div>

      <div className="flex items-center gap-2">
        <Timer size={16} className="text-slate-400" />

        <Typography.Text type="secondary">Rest timer</Typography.Text>

        <Select<number>
          size="small"
          value={exercise.restSeconds}
          options={REST_OPTIONS}
          disabled={disabled}
          onChange={onRestChange}
          className="!min-w-24"
        />
      </div>
    </div>
  );
};
