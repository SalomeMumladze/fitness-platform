import { Badge, Button, Input } from "antd";

import { Search, RotateCcw, SlidersHorizontal } from "lucide-react";

import { ExerciseViewSwitcher } from "./ExerciseViewSwitcher";

import type { ExerciseView } from "../types/exercise.types";

interface ExerciseToolbarProps {
  search: string;
  view: ExerciseView;
  total: number;
  activeFilterCount: number;
  isFetching: boolean;
  onSearchChange: (value: string) => void;
  onViewChange: (view: ExerciseView) => void;
  onOpenFilters: () => void;
  onReset: () => void;
}

export const ExerciseToolbar = ({
  search,
  view,
  total,
  activeFilterCount,
  isFetching,
  onSearchChange,
  onViewChange,
  onOpenFilters,
  onReset,
}: ExerciseToolbarProps) => {
  return (
    <div className="space-y-4">
      {/* Search and mobile filter button */}
      <div className="flex items-center gap-3">
        <Input
          size="large"
          prefix={<Search size={18} />}
          placeholder="Search exercises..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          allowClear
          maxLength={100}
          className="flex-1"
        />

        <div className="md:hidden">
          <Badge count={activeFilterCount}>
            <Button
              size="large"
              aria-label="Open filters"
              icon={<SlidersHorizontal size={18} />}
              onClick={onOpenFilters}
            />
          </Badge>
        </div>
      </div>

      {/* Results and layout controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span aria-live="polite" className="text-sm text-gray-500">
          {isFetching
            ? "Updating exercises..."
            : `${total} ${total === 1 ? "exercise" : "exercises"}`}
        </span>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <Button
              type="text"
              icon={<RotateCcw size={16} />}
              onClick={onReset}
              disabled={!activeFilterCount && !search}
            >
              Reset filters
            </Button>
          </div>

          <ExerciseViewSwitcher value={view} onChange={onViewChange} />
        </div>
      </div>
    </div>
  );
};
