import { Button, Drawer } from "antd";
import { RotateCcw, SlidersHorizontal } from "lucide-react";

import { ExerciseFilters } from "./ExerciseFilters";

import type {
  Language,
  ExerciseFilters as ExerciseFilterValues,
} from "../types/exercise.types";

interface ExerciseFilterDrawerProps {
  open: boolean;
  language: Language;
  filters: ExerciseFilterValues;
  onClose: () => void;
  onReset: () => void;
  onChange: (values: Partial<ExerciseFilterValues>) => void;
}

export const ExerciseFilterDrawer = ({
  open,
  language,
  filters,
  onClose,
  onReset,
  onChange,
}: ExerciseFilterDrawerProps) => {
  return (
    <Drawer
      open={open}
      onClose={onClose}
      placement="bottom"
      size="auto"
      destroyOnHidden
      title={
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={18} />
          <span>Filters</span>
        </div>
      }
      styles={{
        body: {
          padding: 20,
          maxHeight: "65dvh",
          overflowY: "auto",
        },
        footer: {
          padding: 16,
        },
      }}
      footer={
        <div className="flex flex-col gap-3">
          <Button
            size="large"
            block
            icon={<RotateCcw size={16} />}
            onClick={onReset}
          >
            Reset filters
          </Button>

          <Button type="primary" size="large" block onClick={onClose}>
            Show exercises
          </Button>
        </div>
      }
    >
      <ExerciseFilters
        language={language}
        filters={filters}
        onChange={onChange}
        vertical
      />
    </Drawer>
  );
};
