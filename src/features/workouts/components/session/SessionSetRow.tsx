import { Button, Dropdown, Select, theme } from "antd";

import { Check, Copy, Ellipsis, Trash2 } from "lucide-react";

import { SessionSetInput } from "./SessionSetInput";
import { SessionSetTarget } from "./SessionSetTarget";

import { SESSION_TRACKING_FIELDS } from "@/features/workouts/constants/session-fields.constants";

import { validateSessionSet } from "@/features/exercises/validation/validateSessionSet";

import type {
  SessionSet,
  SessionSetValues,
} from "@/features/workouts/types/session.types";

import type {
  ExerciseTrackingType,
  WorkoutSetType,
} from "@/features/workouts/types/workout.types";

interface SessionSetRowProps {
  set: SessionSet;
  index: number;
  trackingType: ExerciseTrackingType;

  disabled?: boolean;
  canRemove: boolean;
  canDuplicate: boolean;

  onChange: (values: Partial<SessionSetValues>) => void;
  onTypeChange: (type: WorkoutSetType) => void;
  onComplete: () => void;
  onDuplicate: () => void;
  onRemove: () => void;
}

export const SessionSetRow = ({
  set,
  index,
  trackingType,
  disabled,
  canRemove,
  canDuplicate,
  onChange,
  onTypeChange,
  onComplete,
  onDuplicate,
  onRemove,
}: SessionSetRowProps) => {
  const { token } = theme.useToken();

  const fields = SESSION_TRACKING_FIELDS[trackingType];

  const canComplete = set.isCompleted || validateSessionSet(set, trackingType);

  return (
    <tr
      style={{
        backgroundColor: set.isCompleted ? token.colorSuccessBg : undefined,
      }}
    >
      <td className="p-2">
        <Select<WorkoutSetType>
          value={set.type}
          disabled={disabled}
          suffixIcon={null}
          size="small"
          className="!w-12"
          onChange={onTypeChange}
          aria-label={`Set ${index + 1} type`}
          options={[
            { value: "NORMAL", label: index + 1 },
            { value: "WARMUP", label: "W" },
            { value: "DROP", label: "D" },
            { value: "FAILURE", label: "F" },
          ]}
        />
      </td>

      <td className="p-2">
        <SessionSetTarget set={set} />
      </td>

      {fields.map((field) => (
        <td key={field} className="min-w-20 p-2">
          <SessionSetInput
            field={field}
            value={set[field]}
            disabled={disabled}
            onChange={(value) => onChange({ [field]: value })}
          />
        </td>
      ))}

      <td className="p-2 text-center">
        <Button
          type={set.isCompleted ? "primary" : "default"}
          color={set.isCompleted ? "green" : "default"}
          variant={set.isCompleted ? "solid" : "outlined"}
          icon={<Check size={16} />}
          disabled={disabled || !canComplete}
          aria-label={set.isCompleted ? "Mark set incomplete" : "Complete set"}
          aria-pressed={set.isCompleted}
          onClick={onComplete}
        />
      </td>

      <td className="p-2">
        <Dropdown
          trigger={["click"]}
          disabled={disabled}
          menu={{
            items: [
              {
                key: "duplicate",
                label: "Duplicate set",
                icon: <Copy size={15} />,
                disabled: !canDuplicate,
              },
              {
                key: "remove",
                label: "Remove set",
                icon: <Trash2 size={15} />,
                danger: true,
                disabled: !canRemove,
              },
            ],
            onClick: ({ key }) => {
              if (key === "duplicate") {
                onDuplicate();
              }

              if (key === "remove") {
                onRemove();
              }
            },
          }}
        >
          <Button
            type="text"
            icon={<Ellipsis size={18} />}
            disabled={disabled}
            aria-label="Set actions"
          />
        </Dropdown>
      </td>
    </tr>
  );
};
