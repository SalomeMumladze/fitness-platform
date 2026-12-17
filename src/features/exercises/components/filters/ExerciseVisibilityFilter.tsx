import { Segmented } from "antd";

import type { Language } from "../../types/exercise.types";
import type { ExerciseVisibility } from "../../types/exercise-management.types";

interface ExerciseVisibilityFilterProps {
  language: Language;
  value: ExerciseVisibility;
  onChange: (value: ExerciseVisibility) => void;
}

const OPTIONS = {
  EN: [
    { label: "Active", value: "ACTIVE" },
    { label: "Hidden", value: "HIDDEN" },
    { label: "All", value: "ALL" },
  ],
  KA: [
    { label: "აქტიური", value: "ACTIVE" },
    { label: "დამალული", value: "HIDDEN" },
    { label: "ყველა", value: "ALL" },
  ],
} satisfies Record<string, { label: string; value: ExerciseVisibility }[]>;

export const ExerciseVisibilityFilter = ({
  language,
  value,
  onChange,
}: ExerciseVisibilityFilterProps) => (
  <Segmented<ExerciseVisibility>
    block
    value={value}
    options={language === "KA" ? OPTIONS.KA : OPTIONS.EN}
    onChange={onChange}
  />
);
