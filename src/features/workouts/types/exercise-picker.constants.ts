import type { ExerciseScope } from "../types/exercise-picker.types";

export const EXERCISE_PICKER_PAGE_SIZE = 20;

export const EXERCISE_PICKER_LIST_HEIGHT = 420;

export const EXERCISE_PICKER_ITEM_HEIGHT = 76;

export const EXERCISE_PICKER_SCROLL_THRESHOLD = 150;

export const EXERCISE_PICKER_SEARCH_DELAY = 300;

export const EXERCISE_SCOPE_OPTIONS: {
  label: string;
  value: ExerciseScope;
}[] = [
  {
    label: "All exercises",
    value: "ALL",
  },
  {
    label: "Favorites",
    value: "FAVORITES",
  },
  {
    label: "My exercises",
    value: "CUSTOM",
  },
];
