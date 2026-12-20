import { Alert, Button, Result, Skeleton, Tag } from "antd";
import {
  ArrowLeft,
  ChartNoAxesColumnIncreasing,
  Layers,
  Target,
  BicepsFlexed,
  MapPin,
} from "lucide-react";
import { useNavigate, useLocation, generatePath } from "react-router-dom";
import { ExerciseDetailsTabs } from "../components/analytics/ExerciseDetailsTabs";

import { PATHS } from "@/router/path";

import { useExerciseDetails } from "../hooks/useExerciseDetails";
import { useExerciseOptions } from "../hooks/useExerciseOptions";
import { useExercisePermissions } from "../hooks/useExercisePermissions";

import { ExercisePreview } from "../components/details/ExercisePreview";
import { ExerciseContent } from "../components/details/ExerciseContent";
import { ExerciseActions } from "../components/management/ExerciseActions";
import { ExerciseStatusTag } from "../components/management/ExerciseStatusTag";
import { FavoriteExerciseButton } from "../components/FavoriteExerciseButton";

import { DIFFICULTY_CONFIG } from "../constants/exercise.constants";
import { EXERCISE_TRANSLATIONS } from "../constants/exercise.translations";

export const ExerciseDetailsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { exercise, language, isLoading, isFetching, isError, error, refetch } =
    useExerciseDetails();

  const {
    options,
    isLoading: isOptionsLoading,
    isError: isOptionsError,
  } = useExerciseOptions();

  const { permissions } = useExercisePermissions(exercise);

  const t = EXERCISE_TRANSLATIONS[language];

  const goBack = () => {
    const from = location.state?.from;
    const libraryPath = PATHS.APP.EXERCISES;

    if (
      typeof from === "string" &&
      (from === libraryPath || from.startsWith(`${libraryPath}?`))
    ) {
      navigate(-1);
      return;
    }

    navigate(libraryPath, { replace: true });
  };

  if (isLoading || (isFetching && !exercise)) {
    return (
      <section className="mx-auto w-full max-w-7xl space-y-6">
        <Skeleton.Button active />
        <div className="grid gap-6 lg:grid-cols-[minmax(280px,30%)_minmax(0,1fr)]">
          <Skeleton.Node active style={{ width: "100%", height: 480 }} />
          <Skeleton active paragraph={{ rows: 12 }} />
        </div>
      </section>
    );
  }

  if (error && "status" in error && error.status === 404) {
    return (
      <Result
        status="404"
        title="Exercise not found"
        extra={<Button onClick={goBack}>Back to exercises</Button>}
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
        extra={<Button onClick={goBack}>Back to exercises</Button>}
      />
    );
  }

  const difficulty = DIFFICULTY_CONFIG[exercise.difficulty];
  const primaryMuscle = exercise.muscles.find(({ role }) => role === "PRIMARY");
  const canManage = Boolean(permissions?.canEdit);

  const metadata = [
    {
      key: "category",
      label: exercise.category.name,
      icon: Layers,
    },
    {
      key: "mechanic",
      label: exercise.mechanic && t.mechanic[exercise.mechanic],
      icon: Target,
    },
    {
      key: "force",
      label: exercise.force && t.force[exercise.force],
      icon: BicepsFlexed,
    },
    ...exercise.locations.map((value) => ({
      key: `location-${value}`,
      label: t.location[value],
      icon: MapPin,
    })),
  ];

  return (
    <section className="mx-auto w-full max-w-7xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button type="text" icon={<ArrowLeft size={18} />} onClick={goBack}>
          Back to exercises
        </Button>
        <div className="flex flex-wrap items-center gap-2">
          {canManage && <ExerciseStatusTag isActive={exercise.isActive} />}
          <FavoriteExerciseButton exerciseId={exercise.id} showLabel />
          {canManage && (
            <ExerciseActions
              exercise={exercise}
              options={options}
              editDisabled={isOptionsLoading || isOptionsError}
              onDeleted={goBack}
            />
          )}
        </div>
      </div>

      {canManage && isOptionsError && (
        <Alert
          type="warning"
          showIcon
          title="Failed to load exercise management options."
        />
      )}

      <div
        className="
          grid grid-cols-1 items-start gap-6
          lg:grid-cols-[minmax(280px,30%)_minmax(0,1fr)]
        "
      >
        <aside className="min-w-0 lg:sticky lg:top-6">
          <ExercisePreview
            key={exercise.id}
            name={exercise.name}
            media={exercise.media}
            muscle={primaryMuscle?.slug}
            category={exercise.category.slug}
          />
        </aside>

        <article className="min-w-0 space-y-6">
          <header className="space-y-3">
            {exercise.isCustom && (
              <Tag color="blue" className="m-0!">
                Custom exercise
              </Tag>
            )}

            <h1
              className="
                text-3xl font-bold tracking-tight
                sm:text-4xl xl:text-5xl
              "
            >
              {exercise.name}
            </h1>

            <div className="flex flex-wrap items-center gap-2">
              <Tag
                color={difficulty.color}
                className="m-0! rounded-full! px-3! py-1!"
              >
                <span className="inline-flex items-center gap-2">
                  <ChartNoAxesColumnIncreasing size={15} />
                  {t.difficulty[exercise.difficulty]}
                </span>
              </Tag>

              {metadata.map(({ key, label, icon: Icon }) =>
                label ? (
                  <Tag
                    color="blue"
                    key={key}
                    className="m-0! rounded-full! px-3! py-1!"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon size={15} />
                      {label}
                    </span>
                  </Tag>
                ) : null,
              )}
            </div>
          </header>

          <ExerciseDetailsTabs
            exerciseId={exercise.id}
            overview={
              <div className="min-w-0 space-y-4">
                <ExerciseContent key={exercise.id} exercise={exercise} />
              </div>
            }
            onViewRoutine={(routineId) =>
              navigate(
                generatePath(PATHS.APP.ROUTINE_DETAILS, {
                  id: routineId,
                }),
              )
            }
          />
        </article>
      </div>
    </section>
  );
};
