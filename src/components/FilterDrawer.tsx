import type { ReactNode } from "react";

import { Button, Drawer } from "antd";
import { RotateCcw, SlidersHorizontal } from "lucide-react";

interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  onReset: () => void;
  children: ReactNode;
  title?: string;
  submitLabel?: string;
}

export const FilterDrawer = ({
  open,
  onClose,
  onReset,
  children,
  title = "Filters",
  submitLabel = "Show results",
}: FilterDrawerProps) => {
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
          <span>{title}</span>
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
            {submitLabel}
          </Button>
        </div>
      }
    >
      {children}
    </Drawer>
  );
};
