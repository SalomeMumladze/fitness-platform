import type { ReactNode } from "react";

import { Tabs } from "antd";

import { ExerciseAnalytics } from "./ExerciseAnalytics";

import { ExerciseHistory } from "./ExerciseHistory";

import { ExerciseUsedInRoutines } from "./ExerciseUsedInRoutines";

interface ExerciseDetailsTabsProps {
  exerciseId: string;
  overview: ReactNode;

  onViewRoutine?: (routineId: string) => void;
}

export const ExerciseDetailsTabs = ({
  exerciseId,
  overview,
  onViewRoutine,
}: ExerciseDetailsTabsProps) => {
  return (
    <Tabs
      key={exerciseId}
      defaultActiveKey="overview"
      destroyOnHidden
      items={[
        {
          key: "overview",
          label: "Overview",
          children: overview,
        },
        {
          key: "statistics",
          label: "Statistics",
          children: <ExerciseAnalytics exerciseId={exerciseId} />,
        },
        {
          key: "history",
          label: "History",
          children: <ExerciseHistory exerciseId={exerciseId} />,
        },
        {
          key: "routines",
          label: "Routines",
          children: (
            <ExerciseUsedInRoutines
              exerciseId={exerciseId}
              onViewRoutine={onViewRoutine}
            />
          ),
        },
      ]}
    />
  );
};
