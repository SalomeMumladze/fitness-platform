import { Button, Typography } from "antd";

import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";

interface PlannerWeekNavigationProps {
  label: string;
  disabled?: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onToday: () => void;
}

export const PlannerWeekNavigation = ({
  label,
  disabled,
  onPrevious,
  onNext,
  onToday,
}: PlannerWeekNavigationProps) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-2">
        <CalendarDays size={20} />

        <Typography.Title level={5} className="!m-0">
          {label}
        </Typography.Title>
      </div>

      <div className="flex items-center gap-2">
        <Button
          disabled={disabled}
          icon={<ChevronLeft size={16} />}
          onClick={onPrevious}
          aria-label="Previous week"
        />

        <Button disabled={disabled} onClick={onToday}>
          Today
        </Button>

        <Button
          disabled={disabled}
          icon={<ChevronRight size={16} />}
          onClick={onNext}
          aria-label="Next week"
        />
      </div>
    </div>
  );
};
