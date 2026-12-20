import { Button, Card, Result, Skeleton, Typography, Tabs } from "antd";
import { generatePath, useNavigate, useParams } from "react-router-dom";

import { PATHS } from "@/router/path";
import { useLanguage } from "@/features/language/hooks/useLanguage";

import { useRoutineDetails } from "../hooks/useRoutineDetails";

import { RoutineDetailsHeader } from "../components/details/RoutineDetailsHeader";
import { RoutineDetailsSummary } from "../components/details/RoutineDetailsSummary";
import { RoutineExerciseList } from "../components/details/RoutineExerciseList";

import { StartRoutineWorkoutButton } from "../components/details/StartRoutineWorkoutButton";

import { RoutineAnalytics } from "../components/analistycs/RoutineAnalytics";
import { RoutineHistory } from "../components/analistycs/RoutineHistory";

export const RoutineDetailsPage = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { language } = useLanguage();

  const { routine, isLoading, isFetching, isError, refetch } =
    useRoutineDetails(id, language);

  const handleBack = () => {
    navigate(PATHS.APP.ROUTINES);
  };

  const handleEdit = () => {
    if (!id) return;

    navigate(generatePath(PATHS.APP.ROUTINE_EDIT, { id }));
  };

  if (isLoading || (isFetching && !routine)) {
    return (
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <Skeleton active paragraph={{ rows: 2 }} />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <Card key={index}>
              <Skeleton active paragraph={{ rows: 1 }} />
            </Card>
          ))}
        </div>

        {Array.from({ length: 3 }, (_, index) => (
          <Card key={index}>
            <Skeleton active paragraph={{ rows: 5 }} />
          </Card>
        ))}
      </div>
    );
  }

  if (isError || !routine) {
    return (
      <Result
        status="error"
        title="Unable to load routine"
        subTitle="The routine may be unavailable or has been deleted."
        extra={[
          <Button key="back" onClick={handleBack}>
            My Routines
          </Button>,
          <Button key="retry" type="primary" onClick={() => refetch()}>
            Try again
          </Button>,
        ]}
      />
    );
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 pb-8">
      <RoutineDetailsHeader
        routine={routine}
        onBack={handleBack}
        onEdit={handleEdit}
        onDeleted={handleBack}
      />

      <StartRoutineWorkoutButton
        routineId={routine.id}
        disabled={routine.exercises.some(
          ({ exercise }) => !exercise.isAvailable,
        )}
      />
      <Tabs
        defaultActiveKey="overview"
        items={[
          {
            key: "overview",
            label: "Overview",
            children: (
              <div className="min-w-0 space-y-4">
                <RoutineDetailsSummary routine={routine} />
              </div>
            ),
          },
          {
            key: "statistics",
            label: "Statistics",
            children: (
              <RoutineAnalytics key={routine.id} routineId={routine.id} />
            ),
          },
          {
            key: "history",
            label: "History",
            children: (
              <RoutineHistory key={routine.id} routineId={routine.id} />
            ),
          },
        ]}
      />
      <RoutineExerciseList exercises={routine.exercises} />

      <Typography.Text type="secondary" className="text-center text-xs">
        Last updated: {new Date(routine.updatedAt).toLocaleDateString()}
      </Typography.Text>
    </div>
  );
};
