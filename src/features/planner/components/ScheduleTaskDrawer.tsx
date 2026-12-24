import { useState } from "react";

import {
  Alert,
  Button,
  Drawer,
  Empty,
  Input,
  Skeleton,
  Typography,
  theme,
} from "antd";

import { CalendarDays, Dumbbell, Plus, Search } from "lucide-react";

import dayjs from "dayjs";

import { ScheduleFields } from "./scheduling/ScheduleFields";
import type { PlannerSettings } from "../types/planner-advanced.types";
import type {
  PlannerSchedulingPayload,
  PlannerRoutineItem,
} from "../types/planner.types";

interface ScheduleTaskDrawerProps {
  date: string | null;
  routines: PlannerRoutineItem[];
  loading?: boolean;
  routinesLoading?: boolean;
  routinesError?: boolean;

  onClose: () => void;
  settings?: PlannerSettings;
  onSelect: (
    routine: PlannerRoutineItem,
    scheduling: PlannerSchedulingPayload,
  ) => void;
}

export const ScheduleTaskDrawer = ({
  date,
  routines,
  loading,
  routinesLoading,
  routinesError,
  onClose,
  onSelect,
  settings,
}: ScheduleTaskDrawerProps) => {
  const { token } = theme.useToken();

  const [schedule, setSchedule] = useState<PlannerSchedulingPayload>({});
  const scheduling = {
    timezone: settings?.timezone ?? "UTC",
    estimatedDurationMinutes: settings?.defaultWorkoutDuration ?? 60,
    reminderMinutes: settings?.defaultReminderMinutes ?? [30],
    ...schedule,
  };
  const [search, setSearch] = useState("");

  const filteredRoutines = routines.filter((routine) =>
    routine.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  const handleClose = () => {
    if (loading) return;

    onClose();
  };

  return (
    <Drawer
      open={Boolean(date)}
      placement="bottom"
      size="large"
      title="Schedule workout"
      onClose={handleClose}
      destroyOnHidden
      closable={!loading}
      keyboard={!loading}
      maskClosable={!loading}
      afterOpenChange={(open) => {
        if (!open) {
          setSearch("");
          setSchedule({});
        }
      }}
      styles={{
        body: {
          padding: 16,
        },
      }}
    >
      <div className="mx-auto max-w-2xl space-y-4">
        <div
          className="flex items-center gap-3 rounded-xl p-3"
          style={{
            backgroundColor: token.colorPrimaryBg,
            color: token.colorPrimary,
          }}
        >
          <CalendarDays size={21} />

          <div>
            <span className="block text-xs">Selected date</span>

            <span className="font-semibold">
              {date ? dayjs(date).format("dddd, MMMM D, YYYY") : ""}
            </span>
          </div>
        </div>

        <ScheduleFields
          value={scheduling}
          onChange={setSchedule}
          disabled={loading}
        />
        <Input
          size="large"
          allowClear
          value={search}
          prefix={<Search size={18} />}
          placeholder="Search your routines"
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="flex items-center justify-between">
          <Typography.Text strong>My routines</Typography.Text>

          {!routinesLoading && !routinesError && (
            <Typography.Text type="secondary" className="!text-xs">
              {filteredRoutines.length} routines
            </Typography.Text>
          )}
        </div>

        {routinesError ? (
          <Alert type="error" showIcon title="Failed to load routines" />
        ) : routinesLoading ? (
          <Skeleton active paragraph={{ rows: 5 }} />
        ) : !filteredRoutines.length ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={
              search ? "No matching routines" : "No routines available"
            }
          />
        ) : (
          <div className="space-y-2">
            {filteredRoutines.map((routine) => (
              <div
                key={routine.id}
                className="
                  flex items-center gap-3
                  rounded-xl border p-3
                "
                style={{
                  borderColor: token.colorBorderSecondary,
                  backgroundColor: token.colorBgContainer,
                }}
              >
                <div
                  className="
                    flex size-11 shrink-0
                    items-center justify-center rounded-xl
                  "
                  style={{
                    backgroundColor: token.colorPrimaryBg,
                    color: token.colorPrimary,
                  }}
                >
                  <Dumbbell size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <Typography.Text strong className="block break-words">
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
                  size="large"
                  disabled={loading}
                  icon={<Plus size={18} />}
                  aria-label={`Schedule ${routine.name}`}
                  onClick={() => onSelect(routine, scheduling)}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </Drawer>
  );
};
