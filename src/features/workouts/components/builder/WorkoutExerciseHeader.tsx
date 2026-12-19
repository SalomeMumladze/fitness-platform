import type { ReactNode } from "react";
import { Button, Dropdown, Typography, theme } from "antd";

import {
  Dumbbell,
  Ellipsis,
  ChevronUp,
  ChevronDown,
  Trash2,
} from "lucide-react";

interface WorkoutExerciseHeaderProps {
  name: string;
  index: number;
  canMoveUp: boolean;
  canMoveDown: boolean;
  dragHandle?: ReactNode;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onRemove: () => void;
}

export function WorkoutExerciseHeader({
  name,
  index,
  canMoveUp,
  canMoveDown,
  dragHandle,
  onMoveUp,
  onMoveDown,
  onRemove,
}: WorkoutExerciseHeaderProps) {
  const { token } = theme.useToken();

  return (
    <div className="flex items-center gap-3">
      {dragHandle}

      <div
        className="flex size-12 shrink-0 items-center justify-center rounded-xl"
        style={{
          background: token.colorPrimaryBg,
          color: token.colorPrimary,
        }}
      >
        <Dumbbell size={23} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <Typography.Text type="secondary" className="text-xs">
          Exercise {index + 1}
        </Typography.Text>

        <Typography.Text strong>{name}</Typography.Text>
      </div>

      <Dropdown
        trigger={["click"]}
        menu={{
          items: [
            {
              key: "up",
              label: "Move up",
              icon: <ChevronUp size={16} />,
              disabled: !canMoveUp,
            },
            {
              key: "down",
              label: "Move down",
              icon: <ChevronDown size={16} />,
              disabled: !canMoveDown,
            },
            { type: "divider" },
            {
              key: "remove",
              label: "Remove exercise",
              icon: <Trash2 size={16} />,
              danger: true,
            },
          ],
          onClick: ({ key }) => {
            if (key === "up") onMoveUp();
            if (key === "down") onMoveDown();
            if (key === "remove") onRemove();
          },
        }}
      >
        <Button
          type="text"
          aria-label="Exercise actions"
          icon={<Ellipsis size={20} />}
        />
      </Dropdown>
    </div>
  );
}
