import { Input, Select, Spin, Typography } from "antd";
import { Search, ArrowDownUp } from "lucide-react";

import type { RoutineSort } from "../../hooks/useRoutines";

interface RoutineToolbarProps {
  search: string;
  sort: RoutineSort;
  total: number;
  filteredTotal: number;
  isFetching: boolean;
  onSearchChange: (value: string) => void;
  onSortChange: (value: RoutineSort) => void;
}

const SORT_OPTIONS = [
  { label: "Recently updated", value: "RECENT" },
  { label: "Name (A–Z)", value: "NAME_ASC" },
  { label: "Name (Z–A)", value: "NAME_DESC" },
];

export function RoutineToolbar({
  search,
  sort,
  total,
  filteredTotal,
  isFetching,
  onSearchChange,
  onSortChange,
}: RoutineToolbarProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          allowClear
          size="large"
          maxLength={100}
          prefix={<Search size={17} />}
          placeholder="Search routines..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          className="flex-1"
        />

        <Select<RoutineSort>
          size="large"
          prefix={<ArrowDownUp size={15} />}
          value={sort}
          options={SORT_OPTIONS}
          onChange={onSortChange}
          className="w-full sm:!w-52"
        />
      </div>

      <div className="flex items-center gap-3">
        <Typography.Text type="secondary">
          {filteredTotal === total
            ? `${total} ${total === 1 ? "routine" : "routines"}`
            : `${filteredTotal} of ${total} routines`}
        </Typography.Text>

        {isFetching && (
          <div className="flex items-center gap-2">
            <Spin size="small" />

            <Typography.Text type="secondary">Updating...</Typography.Text>
          </div>
        )}
      </div>
    </div>
  );
}
