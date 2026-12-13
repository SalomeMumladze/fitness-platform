import { Alert, Button, Result, Skeleton, Tag, theme } from "antd";
import { ArrowLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

import { PATHS } from "@/router/path";

import { useExerciseDetails } from "../hooks/useExerciseDetails";

import { ExercisePreview } from "../components/details/ExercisePreview";
import { ExerciseOverview } from "../components/details/ExerciseOverview";
import { ExerciseMuscleGroups } from "../components/details/ExerciseMuscleGroups";
import { ExerciseContent } from "../components/details/ExerciseContent";

import { DIFFICULTY_CONFIG } from "../constants/exercise.constants";

export const ExerciseDetailsPage = () => {
  const { token } = theme.useToken();

  const navigate = useNavigate();
  const location = useLocation();

  const {
    exercise,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useExerciseDetails();

  const goBack = () => {
    const from = location.state?.from;
    const libraryPath = PATHS.APP.EXERCISES;

    const hasLibraryOrigin =
      typeof from === "string" &&
      (from === libraryPath ||
        from.startsWith(`${libraryPath}?`));

    if (hasLibraryOrigin) {
      navigate(-1);
      return;
    }

    navigate(libraryPath, { replace: true });
  };

  if (isLoading || (isFetching && !exercise)) {
    return (
      <section className="space-y-6">
        <Skeleton active paragraph={{ rows: 1 }} />

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-6">
            <div
              style={{ backgroundColor: token.colorFillSecondary }}
              className="aspect-video animate-pulse rounded-2xl"
            />

            <Skeleton active paragraph={{ rows: 6 }} />
          </div>

          <Skeleton active paragraph={{ rows: 8 }} />
        </div>
      </section>
    );
  }

  if (error && "status" in error && error.status === 404) {
    return (
      <Result
        status="404"
        title="Exercise not found"
        subTitle="The requested exercise is unavailable."
        extra={
          <Button type="primary" onClick={goBack}>
            Back to exercises
          </Button>
        }
      />
    );
  }

  if (isError) {
    return (
      <Alert
        type="error"
        showIcon
        title="Failed to load exercise details."
        action={
          <Button size="small" onClick={refetch}>
            Retry
          </Button>
        }
      />
    );
  }

  if (!exercise) {
    return (
      <Result
        status="404"
        title="Exercise unavailable"
        extra={
          <Button onClick={goBack}>
            Back to exercises
          </Button>
        }
      />
    );
  }

  const difficulty = DIFFICULTY_CONFIG[exercise.difficulty];

  const primaryMuscle = exercise.muscles.find(
    ({ role }) => role === "PRIMARY",
  );

  return (
    <section className="space-y-6">
      <Button
        type="text"
        icon={<ArrowLeft size={18} />}
        onClick={goBack}
      >
        Back to exercises
      </Button>

      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Tag>{exercise.category.name}</Tag>

          <Tag color={difficulty.color}>
            {difficulty.label}
          </Tag>
        </div>

        <h1 className="text-2xl font-bold md:text-3xl">
          {exercise.name}
        </h1>
      </header>

      <div
        className="
          grid grid-cols-1 items-start gap-6
          xl:grid-cols-[minmax(0,1fr)_360px]
          2xl:grid-cols-[minmax(0,1fr)_400px]
        "
      >
        <main className="min-w-0 space-y-6">
          <ExercisePreview
            key={exercise.id}
            name={exercise.name}
            media={exercise.media}
            muscle={primaryMuscle?.slug}
            category={exercise.category.slug}
          />

          <ExerciseContent exercise={exercise} />
        </main>

        <aside className="min-w-0 space-y-4">
          <ExerciseOverview exercise={exercise} />

          <ExerciseMuscleGroups muscles={exercise.muscles} />
        </aside>
      </div>
    </section>
  );
};