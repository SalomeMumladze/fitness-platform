import { useEffect, useState } from "react";

import { EXERCISE_PICKER_SEARCH_DELAY } from "../types/exercise-picker.constants";

import type { ExerciseListItem } from "@/features/exercises/types/exercise.types";

import type {
  ExerciseScope,
  SelectedExercises,
  UseExercisePickerOptions,
} from "../types/exercise-picker.types";

export function useExercisePicker({
  maxSelection,
  onClose,
  onSelect,
}: UseExercisePickerOptions) {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [scope, setScope] = useState<ExerciseScope>("ALL");
  const [selected, setSelected] = useState<SelectedExercises>({});

  const selectedCount = Object.keys(selected).length;

  const canSubmit = selectedCount > 0 && selectedCount <= maxSelection;

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, EXERCISE_PICKER_SEARCH_DELAY);

    return () => clearTimeout(timeout);
  }, [search]);

  const toggle = (exercise: ExerciseListItem) => {
    setSelected((previous) => {
      const next = { ...previous };

      if (next[exercise.id]) {
        delete next[exercise.id];
      } else if (Object.keys(next).length < maxSelection) {
        next[exercise.id] = exercise;
      }

      return next;
    });
  };

  const reset = () => {
    setSearch("");
    setDebouncedSearch("");
    setScope("ALL");
    setSelected({});
  };

  const close = () => {
    reset();
    onClose();
  };

  const submit = () => {
    if (!canSubmit) return;

    onSelect(Object.values(selected));
    close();
  };

  return {
    search,
    setSearch,
    debouncedSearch,

    scope,
    setScope,

    selected,
    selectedCount,
    canSubmit,

    toggle,
    close,
    submit,
  };
}
