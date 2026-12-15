import { Button, Dropdown } from "antd";
import type { MenuProps } from "antd";

import { ArrowDownAZ, ArrowDownZA, ChevronDown } from "lucide-react";

type ExerciseSortValue = "NAME_ASC" | "NAME_DESC";

interface ExerciseSortProps {
  value: ExerciseSortValue;
  onChange: (value: ExerciseSortValue) => void;
}

const SORT_OPTIONS = [
  {
    value: "NAME_ASC",
    label: "Name A–Z",
    description: "Alphabetical order",
    icon: ArrowDownAZ,
  },
  {
    value: "NAME_DESC",
    label: "Name Z–A",
    description: "Reverse alphabetical order",
    icon: ArrowDownZA,
  },
] as const;

export const ExerciseSort = ({ value, onChange }: ExerciseSortProps) => {
  const selectedOption =
    SORT_OPTIONS.find((option) => option.value === value) ?? SORT_OPTIONS[0];

  const SelectedIcon = selectedOption.icon;

  const items: MenuProps["items"] = [
    {
      key: "sort-heading",
      type: "group",

      children: SORT_OPTIONS.map(
        ({ value, label, description, icon: Icon }) => ({
          key: value,
          label: (
            <div className="flex items-center gap-3 ">
              <Icon size={19} strokeWidth={1.8} className="shrink-0" />

              <div className="space-y-0.5">
                <div className="text-sm font-medium">{label}</div>

                <div className="text-xs text-slate-500">{description}</div>
              </div>
            </div>
          ),
        }),
      ),
    },
  ];

  const handleSelect: MenuProps["onClick"] = ({ key }) => {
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
        selectedKeys: [value],
        onClick: handleSelect,
      }}
    >
      <Button
        size="middle"
        aria-label={`Sort exercises: ${selectedOption.label}`}
        className="flex items-center gap-2"
      >
        <SelectedIcon size={17} strokeWidth={1.8} />

        <span className="hidden text-slate-500 2xl:inline">Sort by:</span>

        <span className="font-medium">{selectedOption.label}</span>

        <ChevronDown size={14} className="text-slate-400" />
      </Button>
    </Dropdown>
  );
};
