import { Badge, Button, Input } from "antd";
import { Search, RotateCcw, Filter } from "lucide-react";

import { ViewSwitcher } from "./ViewSwitcher";

import type { ListView } from "@/shared/types/view.types";

interface ListToolbarProps {
  search: string;
  view: ListView;
  total: number;
  activeFilterCount: number;
  isFetching: boolean;

  searchPlaceholder: string;
  singularLabel: string;
  pluralLabel: string;

  onSearchChange: (value: string) => void;
  onViewChange: (view: ListView) => void;
  onOpenFilters: () => void;
  onReset: () => void;
}

export const ListToolbar = ({
  search,
  view,
  total,
  activeFilterCount,
  isFetching,

  searchPlaceholder,
  singularLabel,
  pluralLabel,

  onSearchChange,
  onViewChange,
  onOpenFilters,
  onReset,
}: ListToolbarProps) => {
  return (
    <div className="space-y-4">
      {/* Search and mobile filter controls */}
      <div className="flex items-center gap-3">
        <Input
          size="large"
          prefix={<Search size={18} />}
          placeholder={searchPlaceholder}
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
              icon={<Filter size={18} />}
              onClick={onOpenFilters}
            />
          </Badge>
        </div>
      </div>

      {/* Results and layout controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span aria-live="polite" className="text-sm text-gray-500">
          {isFetching
            ? `Updating ${pluralLabel}...`
            : `${total} ${total === 1 ? singularLabel : pluralLabel}`}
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

          <ViewSwitcher value={view} onChange={onViewChange} />
        </div>
      </div>
    </div>
  );
};
