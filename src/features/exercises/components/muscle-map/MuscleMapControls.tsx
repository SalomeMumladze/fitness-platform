import { Segmented } from "antd";

import {
  GENDER_OPTIONS,
  MODE_OPTIONS,
  VIEW_OPTIONS,
} from "./muscle-map.constants";

import type {
  MuscleGender,
  MuscleMode,
  MuscleView,
  MuscleMapControlsProps,
} from "./muscle-map.types";

export const MuscleMapControls = ({
  gender,
  mode,
  view,
  onGenderChange,
  onModeChange,
  onViewChange,
}: MuscleMapControlsProps) => {
  return (
    <div className="flex flex-col gap-3">
      <Segmented<MuscleGender>
        block
        value={gender}
        options={GENDER_OPTIONS}
        onChange={onGenderChange}
      />

      <Segmented<MuscleMode>
        block
        value={mode}
        options={MODE_OPTIONS}
        onChange={onModeChange}
      />

      <Segmented<MuscleView>
        block
        value={view}
        options={VIEW_OPTIONS}
        onChange={onViewChange}
      />
    </div>
  );
};
