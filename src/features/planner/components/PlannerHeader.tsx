import { Button, Typography } from "antd";
import { CalendarPlus, PanelRight } from "lucide-react";

interface PlannerHeaderProps {
  disabled?: boolean;
  routinesOpen: boolean;
  onSchedule: () => void;
  onToggleRoutines: () => void;
}

export const PlannerHeader = ({
  disabled,
  routinesOpen,
  onSchedule,
  onToggleRoutines,
}: PlannerHeaderProps) => {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <Typography.Title level={2} className="!mb-1 !mt-0">
          Workout Planner
        </Typography.Title>

        <Typography.Text type="secondary">
          Plan your training and stay consistent.
        </Typography.Text>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          icon={<PanelRight size={17} />}
          type={routinesOpen ? "default" : "text"}
          disabled={disabled}
          aria-expanded={routinesOpen}
          onClick={onToggleRoutines}
        >
          My routines
        </Button>

        <Button
          type="primary"
          icon={<CalendarPlus size={17} />}
          disabled={disabled}
          onClick={onSchedule}
        >
          Schedule workout
        </Button>
      </div>
    </header>
  );
};
