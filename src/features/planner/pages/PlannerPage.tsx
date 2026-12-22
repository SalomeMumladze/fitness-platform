import { RecurrenceEditor } from "../components/extras/RecurrenceEditor";
import { PlannerNotes } from "../components/extras/PlannerNotes";
import { PlannerInsights } from "../components/extras/PlannerInsights";
import { PlannerNotifications } from "../components/extras/PlannerNotifications";
import { PlannerSettingsDrawer } from "../components/extras/PlannerSettingsDrawer";
import { PlannerExport } from "../components/extras/PlannerExport";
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
        <div className="mt-3 flex flex-wrap gap-2">
          <PlannerNotifications />
          <PlannerSettingsDrawer />
          <PlannerExport range={week.dateRange} />
        </div>
      </header>
      <Tabs
        activeKey={week.tab}
        onChange={(key) =>
          week.setTab(
            key === "recurring"
              ? "recurring"
              : key === "insights"
                ? "insights"
                : key === "programs"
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
          { key: "insights", label: "Insights" },
          { key: "recurring", label: "Recurring" },
        ]}
      />
      {week.tab === "recurring" ? (
        <RecurrenceEditor />
      ) : week.tab === "insights" ? (
        <PlannerInsights range={week.dateRange} onNavigate={week.setTab} />
      ) : week.tab === "programs" ? (
        <PlannerProgramsPage
          routines={props.routines}
          today={week.today}
          timezone={settings?.timezone}
        />
      ) : week.tab === "analytics" ? (
        <PlannerAnalyticsPage today={week.today} />
      ) : (
        <>
          <PlannerCalendarSection {...props} week={week} settings={settings} />
          <PlannerNotes date={week.date} />
        </>
      )}
    </div>
  );
};
