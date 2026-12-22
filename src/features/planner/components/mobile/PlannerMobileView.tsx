import { useState } from "react";

import { Divider } from "antd";

import type { PlannerTask, PlannerTaskAction } from "../../types/planner.types";

import type { WorkoutPlannerController } from "../../hooks/useWorkoutPlanner";

import type { PlannerWorkoutActionsController } from "../../hooks/usePlannerWorkoutActions";

import type { usePlannerWeek } from "../../hooks/usePlannerWeek";

import { PlannerMobileSummary } from "./PlannerMobileSummary";
import { PlannerMobileWeekStrip } from "./PlannerMobileWeekStrip";
import { PlannerMobileAgenda } from "./PlannerMobileAgenda";

interface PlannerMobileViewProps {
  week: ReturnType<typeof usePlannerWeek>;

  controller: WorkoutPlannerController;
  workoutActions: PlannerWorkoutActionsController;

  onAdd: (date: string) => void;
  onRemove: (id: string) => void;
  onViewRoutine: (id: string) => void;

  onAction: (action: PlannerTaskAction, task: PlannerTask) => void;
}

export const PlannerMobileView = ({
  week,
  controller,
  workoutActions,
  onAdd,
  onRemove,
  onViewRoutine,
  onAction,
}: PlannerMobileViewProps) => {
  const [selectedWeekday, setSelectedWeekday] = useState(() => {
    const todayIndex = week.days.findIndex((day) => day.isToday);

    return todayIndex >= 0 ? todayIndex : 0;
  });

  const selectedDay = week.days[selectedWeekday] ?? week.days[0];

  const selectedDate = selectedDay.date;

  const dayTasks = controller.getDayTasks(selectedDate);

  const disabled =
    controller.isBusy ||
    workoutActions.isStarting ||
    Boolean(controller.activeDrag);

  const handleSelectDate = (date: string) => {
    const index = week.days.findIndex((day) => day.date === date);

    if (index >= 0) {
      setSelectedWeekday(index);
    }
  };

  const handleToday = () => {
    const todayIndex = (new Date().getDay() + 6) % 7;

    setSelectedWeekday(todayIndex);

    week.goToToday();
  };

  return (
    <div className="min-w-0 space-y-5">
      <PlannerMobileSummary tasks={controller.tasks} />

      <PlannerMobileWeekStrip
        days={week.days}
        tasks={controller.tasks}
        selectedDate={selectedDate}
        disabled={disabled}
        onSelect={handleSelectDate}
        onPrevious={week.previousWeek}
        onNext={week.nextWeek}
        onToday={handleToday}
      />

      <Divider className="!my-4" />

      <PlannerMobileAgenda
        date={selectedDate}
        tasks={dayTasks}
        controller={controller}
        workoutActions={workoutActions}
        onAdd={onAdd}
        onRemove={onRemove}
        onViewRoutine={onViewRoutine}
        onAction={onAction}
      />
    </div>
  );
};
