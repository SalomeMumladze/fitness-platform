import { Button, DatePicker, Input, Spin, Typography } from "antd";
import { RotateCcw, Search } from "lucide-react";
import dayjs from "dayjs";

import type { WorkoutHistoryFilters as Filters } from "@/features/workouts/hooks/useWorkoutHistory";

interface WorkoutHistoryFiltersProps {
  search: string;
  filters: Filters;
  total: number;
  isFetching?: boolean;
  activeFilterCount: number;
  onSearchChange: (value: string) => void;
  onChange: (changes: Partial<Filters>) => void;
  onReset: () => void;
}

export const WorkoutHistoryFilters = ({
  search,
  filters,
  total,
  isFetching,
  activeFilterCount,
  onSearchChange,
  onChange,
  onReset,
}: WorkoutHistoryFiltersProps) => {
  return (
    <div className="min-w-0 space-y-3">
      <div className="flex min-w-0 flex-col gap-3 lg:flex-row">
        <Input
          allowClear
          maxLength={100}
          prefix={<Search size={16} />}
          placeholder="Search workouts..."
          value={search}
          onChange={(event) =>
            onSearchChange(event.target.value)
          }
          className="!min-w-0 lg:flex-1"
        />

        <DatePicker.RangePicker
          allowClear
          format="MMM D, YYYY"
          placeholder={["Start date", "End date"]}
          value={[
            filters.from ? dayjs(filters.from) : null,
            filters.to
              ? dayjs(filters.to).subtract(1, "millisecond")
              : null,
          ]}
          onChange={(dates) => {
            onChange({
              from: dates?.[0]?.startOf("day").toISOString(),
              to: dates?.[1]
                ?.add(1, "day")
                .startOf("day")
                .toISOString(),
            });
          }}
          className="!w-full lg:!w-auto"
        />

        {(activeFilterCount > 0 || search) && (
          <Button
            type="text"
            icon={<RotateCcw size={15} />}
            onClick={onReset}
          >
            Reset filters
          </Button>
        )}
      </div>

      <div className="flex items-center justify-between gap-2">
        <Typography.Text type="secondary" className="!text-sm">
          {total} {total === 1 ? "workout" : "workouts"}
        </Typography.Text>

        {isFetching && (
          <div className="flex items-center gap-2">
            <Spin size="small" />

            <Typography.Text type="secondary" className="!text-xs">
              Updating...
            </Typography.Text>
          </div>
        )}
      </div>
    </div>
  );
};