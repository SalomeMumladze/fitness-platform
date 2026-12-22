import { useState } from "react";

import { Alert, Card, Empty, Input, Skeleton, Typography } from "antd";

import { Search, Dumbbell } from "lucide-react";

import type { PlannerRoutineItem } from "../../types/planner.types";

import { DraggableRoutine } from "./DraggableRoutine";

interface PlannerSidebarProps {
  routines: PlannerRoutineItem[];
  loading?: boolean;
  error?: boolean;
  disabled?: boolean;
}

export const PlannerSidebar = ({
  routines,
  loading,
  error,
  disabled,
}: PlannerSidebarProps) => {
  const [search, setSearch] = useState("");

  const filtered = routines.filter((routine) =>
    routine.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <Card className="min-w-0 !rounded-xl" styles={{ body: { padding: 16 } }}>
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Dumbbell size={19} />

          <Typography.Title level={5} className="!m-0">
            My routines
          </Typography.Title>
        </div>

        <Typography.Paragraph type="secondary" className="!m-0 !text-xs">
          Drag a routine onto any day to schedule your workout.
        </Typography.Paragraph>

        <Input
          allowClear
          value={search}
          prefix={<Search size={16} />}
          placeholder="Search routines"
          onChange={(event) => setSearch(event.target.value)}
        />

        {error ? (
          <Alert type="error" title="Failed to load routines" showIcon />
        ) : loading ? (
          <Skeleton active paragraph={{ rows: 5 }} />
        ) : !filtered.length ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="No routines found"
          />
        ) : (
          <div className="max-h-[65vh] space-y-2 overflow-y-auto">
            {filtered.map((routine) => (
              <DraggableRoutine
                key={routine.id}
                routine={routine}
                disabled={disabled}
              />
            ))}
          </div>
        )}
      </div>
    </Card>
  );
};
