import {
  Button,
  DatePicker,
  Input,
  Select,
  Segmented,
  Checkbox,
  Space,
} from "antd";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import dayjs from "dayjs";
import type { usePlannerCalendar } from "../../hooks/usePlannerCalendar";
import type { usePlannerFilters } from "../../hooks/usePlannerFilters";
import type { PlannerView } from "../../types/planner-advanced.types";
import { PlannerManagement } from "../scheduling/PlannerManagement";
import type { PlannerRoutineItem } from "../../types/planner.types";
import type { WorkoutPlannerController } from "../../hooks/useWorkoutPlanner";
import type { PlannerSettings } from "../../types/planner-advanced.types";

interface Props {
  calendar: ReturnType<typeof usePlannerCalendar>;
  filters: ReturnType<typeof usePlannerFilters>;
  disabled: boolean;
  routinesOpen: boolean;
  onSchedule: () => void;
  onRest: () => void;
  onToggleRoutines: () => void;
  routines: PlannerRoutineItem[];
  settings?: PlannerSettings;
  date: string;
  controller: WorkoutPlannerController;
}

export function PlannerCalendarToolbar({
  routines,
  calendar,
  filters,
  disabled,
  routinesOpen,
  onSchedule,
  onRest,
  onToggleRoutines,
  settings,
  date,
  controller,
}: Props) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Space wrap>
          <Button
            aria-label="Previous period"
            icon={<ChevronLeft size={16} />}
            disabled={disabled}
            onClick={calendar.previous}
          />
          <strong>{calendar.label}</strong>
          <Button
            aria-label="Next period"
            icon={<ChevronRight size={16} />}
            disabled={disabled}
            onClick={calendar.next}
          />
          <Button disabled={disabled} onClick={calendar.goToToday}>
            Today
          </Button>
          <DatePicker
            allowClear={false}
            value={dayjs(calendar.date)}
            disabled={disabled}
            onChange={(v) => {
              if (v) calendar.setDate(v.format("YYYY-MM-DD"));
            }}
          />
        </Space>
        <Space wrap>
          <Segmented<PlannerView>
            block
            className="!w-[400px] w-full"
            disabled={disabled}
            value={calendar.view}
            onChange={calendar.setView}
            options={[
              { label: "Week", value: "week" },
              { label: "Month", value: "month" },
              { label: "Day", value: "day" },
              { label: "Agenda", value: "agenda" },
            ]}
          />
          <Button disabled={disabled} onClick={onRest}>
            Rest day
          </Button>
          <Button
            className="!hidden lg:!inline-flex"
            disabled={disabled}
            onClick={onToggleRoutines}
          >
            {routinesOpen ? "Hide routines" : "My routines"}
          </Button>
          <Button
            type="primary"
            icon={<Plus size={16} />}
            disabled={disabled}
            onClick={onSchedule}
          >
            Schedule workout
          </Button>
        </Space>
      </div>
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <Space wrap>
          <Input.Search
            allowClear
            placeholder="Search workouts"
            value={filters.search}
            onChange={(e) => filters.setSearch(e.target.value)}
          />
          <Select
            value={filters.status}
            onChange={filters.setStatus}
            options={[
              "ALL",
              "PENDING",
              "IN_PROGRESS",
              "COMPLETED",
              "SKIPPED",
            ].map((value) => ({
              value,
              label:
                value === "ALL" ? "All statuses" : value.replaceAll("_", " "),
            }))}
          />
          <Select
            value={filters.type}
            onChange={filters.setType}
            options={[
              { value: "ALL", label: "All tasks" },
              { value: "WORKOUT", label: "Workouts" },
              { value: "REST_DAY", label: "Rest days" },
            ]}
          />
          <Checkbox
            checked={filters.recurring}
            onChange={(e) => filters.setRecurring(e.target.checked)}
          >
            Recurring
          </Checkbox>

          {filters.hasFilters && <Button onClick={filters.reset}>Reset</Button>}
        </Space>
        <PlannerManagement
          controller={controller}
          date={date}
          routines={routines}
          settings={settings}
          disabled={disabled}
        />
      </div>
    </div>
  );
}
