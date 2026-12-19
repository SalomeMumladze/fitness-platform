import type { UIEvent } from "react";

import { Alert, Button, Empty, Spin, Typography } from "antd";
import VirtualList from "rc-virtual-list";

import { useLanguage } from "@/features/language/hooks/useLanguage";

import { useInfiniteExercises } from "@/features/workouts/hooks/useInfiniteExercises";

import { ExercisePickerItem } from "./ExercisePickerItem";

import {
  EXERCISE_PICKER_LIST_HEIGHT,
  EXERCISE_PICKER_ITEM_HEIGHT,
  EXERCISE_PICKER_SCROLL_THRESHOLD,
} from "@/features/workouts/types/exercise-picker.constants.ts";

import type { Language } from "@/features/language/types/language.types";
import type { ExerciseListItem } from "@/features/exercises/types/exercise.types";

import type {
  ExerciseScope,
  SelectedExercises,
} from "@/features/workouts/types/exercise-picker.types";

interface ExercisePickerListProps {
  search: string;
  scope: ExerciseScope;
  selected: SelectedExercises;
  maxSelection: number;
  onToggle: (exercise: ExerciseListItem) => void;
}

export function ExercisePickerList(props: ExercisePickerListProps) {
  const { language } = useLanguage();

  return (
    <ExercisePickerListContent
      key={JSON.stringify([language, props.search, props.scope])}
      language={language}
      {...props}
    />
  );
}

function ExercisePickerListContent({
  language,
  search,
  scope,
  selected,
  maxSelection,
  onToggle,
}: ExercisePickerListProps & { language: Language }) {
  const {
    exercises,
    total,
    hasNextPage,
    isInitialLoading,
    isLoadingMore,
    isError,
    loadMore,
    refetch,
  } = useInfiniteExercises({
    language,
    search,
    scope,
  });

  const selectedCount = Object.keys(selected).length;

  const handleScroll = (event: UIEvent<HTMLElement>) => {
    const { scrollHeight, scrollTop, clientHeight } = event.currentTarget;

    const remaining = scrollHeight - scrollTop - clientHeight;

    if (remaining <= EXERCISE_PICKER_SCROLL_THRESHOLD) {
      loadMore();
    }
  };

  if (isInitialLoading && !exercises.length) {
    return (
      <div
        className="flex items-center justify-center"
        style={{ height: EXERCISE_PICKER_LIST_HEIGHT }}
      >
        <Spin />
      </div>
    );
  }

  if (isError && !exercises.length) {
    return (
      <Alert
        type="error"
        title="Unable to load exercises"
        action={
          <Button size="small" onClick={() => refetch()}>
            Retry
          </Button>
        }
      />
    );
  }

  if (!exercises.length) {
    return (
      <div
        className="flex items-center justify-center"
        style={{ height: EXERCISE_PICKER_LIST_HEIGHT }}
      >
        <Empty description="No exercises found" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <VirtualList<ExerciseListItem>
        data={exercises}
        height={EXERCISE_PICKER_LIST_HEIGHT}
        itemHeight={EXERCISE_PICKER_ITEM_HEIGHT}
        itemKey="id"
        onScroll={handleScroll}
      >
        {(exercise) => (
          <ExercisePickerItem
            exercise={exercise}
            checked={Boolean(selected[exercise.id])}
            disabled={!selected[exercise.id] && selectedCount >= maxSelection}
            onToggle={onToggle}
          />
        )}
      </VirtualList>

      <div className="flex min-h-7 items-center justify-center gap-2">
        {isLoadingMore ? (
          <Spin size="small" />
        ) : isError ? (
          <Button type="link" size="small" onClick={() => refetch()}>
            Retry
          </Button>
        ) : hasNextPage ? (
          <Button type="link" size="small" onClick={loadMore}>
            Load more
          </Button>
        ) : (
          <Typography.Text type="secondary" className="text-xs">
            {exercises.length} of {total} exercises
          </Typography.Text>
        )}
      </div>
    </div>
  );
}
