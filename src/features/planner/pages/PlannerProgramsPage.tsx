import { Button, Typography } from "antd";
import { useTrainingPrograms } from "../hooks/useTrainingPrograms";
import type { PlannerRoutineItem } from "../types/planner.types";
import { ProgramEnrollmentList } from "../components/programs/ProgramEnrollmentList";
import { ProgramFilters } from "../components/programs/ProgramFilters";
import { ProgramList } from "../components/programs/ProgramList";
import { ProgramDetailsDrawer } from "../components/programs/ProgramDetailsDrawer";
import { ProgramBuilderDrawer } from "../components/programs/ProgramBuilderDrawer";
interface Props {
  routines: PlannerRoutineItem[];
  today: string;
  timezone?: string;
}
export function PlannerProgramsPage({ routines, today, timezone }: Props) {
  const controller = useTrainingPrograms(today);
  return (
    <div className="min-w-0 space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Typography.Title level={3} className="!m-0">
            Training programs
          </Typography.Title>
          <Typography.Text type="secondary">
            Build structured plans and follow your progress.
          </Typography.Text>
        </div>
        <Button type="primary" onClick={() => controller.openEditor("new")}>
          Create program
        </Button>
      </header>
      <ProgramEnrollmentList controller={controller} />
      <ProgramFilters controller={controller} />
      <ProgramList controller={controller} today={today} />
      <ProgramDetailsDrawer
        controller={controller}
        today={today}
        timezone={timezone}
      />
      <ProgramBuilderDrawer controller={controller} routines={routines} />
    </div>
  );
}
