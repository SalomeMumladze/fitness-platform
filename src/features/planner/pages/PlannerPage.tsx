import { Grid, Tabs, Typography } from "antd";
import { usePlannerCalendar } from "../hooks/usePlannerCalendar";
import { useGetPlannerSettingsQuery } from "../api/plannerExtrasApi";
import { PlannerCalendarSection } from "../components/PlannerCalendarSection";
import { PlannerProgramsPage } from "./PlannerProgramsPage";
import { PlannerAnalyticsPage } from "./PlannerAnalyticsPage";
import type { PlannerRoutineItem } from "../types/planner.types";
interface PlannerPageProps {
  routines: PlannerRoutineItem[];
  routinesLoading?: boolean;
  routinesError?: boolean;
}
export const PlannerPage = (props: PlannerPageProps) => {
  const { data: settings } = useGetPlannerSettingsQuery();
  const week = usePlannerCalendar(settings?.timezone);
  const screens = Grid.useBreakpoint();
  return (
    <div className="min-w-0 space-y-5">
      <header>
        <Typography.Title level={screens.lg ? 2 : 3} className="!mb-1 !mt-0">
          Workout Planner
        </Typography.Title>
        <Typography.Text type="secondary">
          Plan your training. Stay consistent.
        </Typography.Text>
      </header>
      <Tabs
        activeKey={
          week.tab === "programs"
            ? "programs"
            : week.tab === "analytics"
              ? "analytics"
              : "calendar"
        }
        onChange={(key) =>
          week.setTab(
            key === "programs"
              ? "programs"
              : key === "analytics"
                ? "analytics"
                : "calendar",
          )
        }
        items={[
          { key: "calendar", label: "Calendar" },
          { key: "analytics", label: "Analytics" },
          { key: "programs", label: "Programs" },
        ]}
      />
      {week.tab === "programs" ? (
        <PlannerProgramsPage
          routines={props.routines}
          today={week.today}
          timezone={settings?.timezone}
        />
      ) : week.tab === "analytics" ? (
        <PlannerAnalyticsPage today={week.today} />
      ) : (
        <PlannerCalendarSection {...props} week={week} settings={settings} />
      )}
    </div>
  );
};
