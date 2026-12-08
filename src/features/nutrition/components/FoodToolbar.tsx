import { Button, Input, Segmented, Spin } from "antd";

import {
  SearchOutlined,
  AppstoreOutlined,
  UnorderedListOutlined,
  FilterOutlined,
  ReloadOutlined,
} from "@ant-design/icons";

import type { FoodView } from "../types/food.types";

interface FoodToolbarProps {
  search: string;
  view: FoodView;
  total: number;
  activeFilterCount: number;
  isFetching: boolean;

  onSearchChange: (search: string) => void;
  onViewChange: (view: FoodView) => void;
  onOpenFilters: () => void;
  onReset: () => void;
}

export const FoodToolbar = ({
  search,
  view,
  total,
  activeFilterCount,
  isFetching,
  onSearchChange,
  onViewChange,
  onOpenFilters,
  onReset,
}: FoodToolbarProps) => (
  <div className="space-y-3">
    <div className="flex items-center gap-3">
      <Input
        size="large"
        allowClear
        prefix={<SearchOutlined />}
        placeholder="Search foods..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <div className="md:hidden">
        <Button size="large" icon={<FilterOutlined />} onClick={onOpenFilters}>
          {activeFilterCount > 0 ? `Filters (${activeFilterCount})` : "Filters"}
        </Button>
      </div>

      <Segmented<FoodView>
        size="large"
        value={view}
        onChange={onViewChange}
        options={[
          {
            value: "grid",
            icon: <AppstoreOutlined />,
          },
          {
            value: "list",
            icon: <UnorderedListOutlined />,
          },
        ]}
      />
    </div>

    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-sm text-gray-500">
        {isFetching && <Spin size="small" />}

        <span>{total} foods found</span>
      </div>

      <Button type="text" icon={<ReloadOutlined />} onClick={onReset}>
        Reset filters
      </Button>
    </div>
  </div>
);
