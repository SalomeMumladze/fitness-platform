import { Button, Dropdown } from "antd";
import type { MenuProps } from "antd";

import {
  ArrowDownAZ,
  ArrowDownZA,
  ArrowDownUp,
  ChevronDown,
} from "lucide-react";

import type { ExerciseSort as ExerciseSortValue } from "../../types/exercise.types";

interface ExerciseSortProps {
  value: ExerciseSortValue | null;
  onChange: (value: ExerciseSortValue | null) => void;
}

const SORT_OPTIONS = [
  {
    value: "NAME_ASC",
    label: "Name A–Z",
    icon: ArrowDownAZ,
  },
  {
    value: "NAME_DESC",
    label: "Name Z–A",
    icon: ArrowDownZA,
  },
] as const;

export const ExerciseSort = ({ value, onChange }: ExerciseSortProps) => {
  const selectedOption = SORT_OPTIONS.find((option) => option.value === value);

  const SelectedIcon = selectedOption?.icon ?? ArrowDownUp;

  const items: MenuProps["items"] = [
    {
      key: "default",
      label: "Default",
      icon: <ArrowDownUp size={18} />,
    },
    {
      type: "divider",
    },
    ...SORT_OPTIONS.map(({ value, label, icon: Icon }) => ({
      key: value,
      label,
      icon: <Icon size={18} />,
    })),
  ];

  const handleSelect: MenuProps["onClick"] = ({ key }) => {
    if (key === "default") {
      onChange(null);
      return;
    }

    const option = SORT_OPTIONS.find((option) => option.value === key);

    if (option) {
      onChange(option.value);
    }
  };

  return (
    <Dropdown
      trigger={["click"]}
      placement="bottomRight"
      menu={{
        items,
        selectable: true,
        selectedKeys: [value ?? "default"],
        onClick: handleSelect,
      }}
    >
      <Button
        aria-label={`Sort exercises: ${selectedOption?.label ?? "Default"}`}
        className="flex items-center gap-2"
        icon={<SelectedIcon size={18} />}
      >
        <span className="hidden sm:inline">
          {selectedOption?.label ?? "Sort by"}
        </span>

        <ChevronDown size={14} className="text-slate-400" />
      </Button>
    </Dropdown>
  );
};
