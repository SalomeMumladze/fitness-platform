import { Segmented } from "antd";
import { LayoutGrid, List } from "lucide-react";

import type { ExerciseView } from "../types/exercise.types";

interface ExerciseViewSwitcherProps {
  value: ExerciseView;
  onChange: (value: ExerciseView) => void;
}

export const ExerciseViewSwitcher = ({
  value,
  onChange,
}: ExerciseViewSwitcherProps) => {
  return (
    <Segmented<ExerciseView>
      value={value}
      onChange={onChange}
      aria-label="Exercise layout"
      options={[
        {
          value: "grid",
          icon: <LayoutGrid size={18} />,
        },
        {
          value: "list",
          icon: <List size={18} />,
        },
      ]}
    />
  );
};