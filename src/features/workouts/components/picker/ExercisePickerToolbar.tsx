import { Input, Segmented, Typography } from "antd";
import { Search } from "lucide-react";

import { EXERCISE_SCOPE_OPTIONS } from "@/features/workouts/types/exercise-picker.constants";

import type { ExerciseScope } from "@/features/workouts/types/exercise-picker.types";

interface ExercisePickerToolbarProps {
  search: string;
  scope: ExerciseScope;
  selectedCount: number;
  maxSelection: number;
  onSearchChange: (value: string) => void;
  onScopeChange: (value: ExerciseScope) => void;
}

export function ExercisePickerToolbar({
  search,
  scope,
  selectedCount,
  onSearchChange,
  onScopeChange,
}: ExercisePickerToolbarProps) {
  return (
    <div className="flex flex-col gap-3">
      <Input
        allowClear
        size="large"
        prefix={<Search size={17} />}
        placeholder="Search exercises..."
        maxLength={100}
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <Segmented<ExerciseScope>
        block
        value={scope}
        options={EXERCISE_SCOPE_OPTIONS}
        onChange={onScopeChange}
      />

      <Typography.Text type="secondary" className="text-xs">
        {selectedCount} selected
      </Typography.Text>
    </div>
  );
}
