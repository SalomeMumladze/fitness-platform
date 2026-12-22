import { Button, Drawer, Empty, Typography, theme } from "antd";

import { Dumbbell, Plus } from "lucide-react";

import dayjs from "dayjs";

import type { PlannerRoutineItem } from "../types/planner.types";

interface ScheduleTaskDrawerProps {
  date: string | null;
  routines: PlannerRoutineItem[];
  loading?: boolean;
  onClose: () => void;
  onSelect: (routine: PlannerRoutineItem) => void;
}

export const ScheduleTaskDrawer = ({
  date,
  routines,
  loading,
  onClose,
  onSelect,
}: ScheduleTaskDrawerProps) => {
  const { token } = theme.useToken();

  return (
    <Drawer
      open={Boolean(date)}
      title="Schedule workout"
      placement="bottom"
      size="large"
      onClose={onClose}
      destroyOnHidden
    >
      <div className="mx-auto max-w-2xl space-y-4">
        <Typography.Text type="secondary">
          {date ? dayjs(date).format("dddd, MMMM D, YYYY") : ""}
        </Typography.Text>

        {!routines.length ? (
          <Empty description="No routines available" />
        ) : (
          routines.map((routine) => (
            <div
              key={routine.id}
              className="flex items-center gap-3 rounded-xl border p-3"
              style={{
                borderColor: token.colorBorderSecondary,
              }}
            >
              <div
                className="flex size-10 shrink-0 items-center justify-center rounded-lg"
                style={{
                  backgroundColor: token.colorPrimaryBg,
                  color: token.colorPrimary,
                }}
              >
                <Dumbbell size={20} />
              </div>

              <div className="min-w-0 flex-1">
                <Typography.Text strong className="block">
                  {routine.name}
                </Typography.Text>

                <Typography.Text type="secondary" className="!text-xs">
                  {routine.exerciseCount} exercises
                  {" · "}
                  {routine.setCount} sets
                </Typography.Text>
              </div>

              <Button
                type="primary"
                disabled={loading}
                icon={<Plus size={16} />}
                onClick={() => onSelect(routine)}
                aria-label={`Add ${routine.name}`}
              />
            </div>
          ))
        )}
      </div>
    </Drawer>
  );
};
