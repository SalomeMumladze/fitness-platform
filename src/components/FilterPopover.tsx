import type { ReactElement, ReactNode } from "react";
import { Button, Popover } from "antd";
import { RotateCcw, SlidersHorizontal } from "lucide-react";

import { useLanguage } from "@/features/language/hooks/useLanguage";
import { COMMON_TRANSLATIONS } from "@/languages/constants/common.translations";

interface FilterPopoverProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onReset: () => void;
  onSubmit?: () => void;

  children: ReactNode;
  trigger: ReactElement;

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
  title,
  submitLabel,
}: FilterPopoverProps) => {
  const { language } = useLanguage();

  const t = COMMON_TRANSLATIONS[language];

  const handleReset = () => {
    onReset();
    onOpenChange(false);
  };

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
          <SlidersHorizontal size={18} className="text-slate-500" />

          <span className="text-base font-semibold">{title ?? t.filters}</span>
        </div>
      }
      content={
        <div className="w-120 max-w-[calc(100vw-48px)]">
          <div className="max-h-[60dvh] overflow-y-auto py-4">{children}</div>

          <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
            <Button
              className="flex-1"
              icon={<RotateCcw size={16} />}
              onClick={handleReset}
            >
              {t.resetFilters}
            </Button>

            <Button type="primary" className="flex-1" onClick={handleSubmit}>
              {submitLabel ?? t.showResults}
            </Button>
          </div>
        </div>
      }
    >
      {trigger}
    </Popover>
  );
};
