import { Button, Drawer } from "antd";

import { ReloadOutlined } from "@ant-design/icons";

import { FoodFilters } from "./FoodFilters";

import type {
  Language,
  FoodFilters as FilterValues,
} from "../types/food.types";

interface FoodFilterDrawerProps {
  open: boolean;
  language: Language;
  filters: FilterValues;

  onChange: (values: Partial<FilterValues>) => void;
  onReset: () => void;
  onClose: () => void;
}

export const FoodFilterDrawer = ({
  open,
  language,
  filters,
  onChange,
  onReset,
  onClose,
}: FoodFilterDrawerProps) => (
  <Drawer
    title="Food filters"
    placement="right"
    open={open}
    onClose={onClose}
    footer={
      <div className="flex gap-3">
        <Button
          block
          icon={<ReloadOutlined />}
          onClick={onReset}
        >
          Reset
        </Button>

        <Button block type="primary" onClick={onClose}>
          Show results
        </Button>
      </div>
    }
  >
    <FoodFilters
      language={language}
      filters={filters}
      onChange={onChange}
      vertical
    />
  </Drawer>
);