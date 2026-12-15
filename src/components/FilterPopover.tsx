import type { ReactNode } from "react";
import { Button, Popover } from "antd";
import { RotateCcw, SlidersHorizontal } from "lucide-react";

interface FilterPopoverProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onReset: () => void;
  onSubmit?: () => void;

  children: ReactNode;
  trigger: ReactNode;

  title?: string;
  submitLabel?: string;
}

export const FilterPopover = ({
  open,
  onOpenChange,
  onReset,
  onSubmit,
  children,
  trigger,
  title = "Filters",
  submitLabel = "Show results",
}: FilterPopoverProps) => {
  const handleSubmit = () => {
    onSubmit?.();
    onOpenChange(false);
  };

  return (
    <Popover
      open={open}
      onOpenChange={onOpenChange}
      trigger="click"
      placement="bottomRight"
      destroyOnHidden
      title={
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <SlidersHorizontal size={18} />

          <span className="text-base font-semibold">{title}</span>
        </div>
      }
      content={
        <div className="w-120 max-w-[calc(100vw-48px)]">
          <div className="max-h-[60dvh] overflow-y-auto py-4">{children}</div>

          <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
            <Button
              className="flex-1"
              icon={<RotateCcw size={16} />}
              onClick={onReset}
            >
              Reset filters
            </Button>

            <Button type="primary" className="flex-1" onClick={handleSubmit}>
              {submitLabel}
            </Button>
          </div>
        </div>
      }
    >
      {trigger}
    </Popover>
  );
};
