import { Switch } from "antd";

import type { MuscleMapControlsProps } from "./muscle-map.types";

export const MuscleMapControls = ({
  gender,
  mode,
  view,
  onGenderChange,
  onModeChange,
  onViewChange,
}: MuscleMapControlsProps) => {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl px-4 py-3 ">
      <div className="flex flex-col items-center gap-1.5">
        <Switch
          className="muscle-map-switch gender-switch"
          aria-label="Female body model"
          checked={gender === "female"}
          onChange={(checked) => onGenderChange(checked ? "female" : "male")}
        />

        <span className="text-xs font-medium">
          {gender === "female" ? "Female" : "Male"}
        </span>
      </div>

      <div className="flex flex-col items-center gap-1.5">
        <Switch
          className="muscle-map-switch"
          aria-label="Advanced anatomy"
          checked={mode === "advanced"}
          onChange={(checked) => onModeChange(checked ? "advanced" : "basic")}
        />

        <span className="text-xs font-medium">Advanced</span>
      </div>

      <div className="flex flex-col items-center gap-1.5">
        <Switch
          className="muscle-map-switch"
          aria-label="Back view"
          checked={view === "back"}
          onChange={(checked) => onViewChange(checked ? "back" : "front")}
        />

        <span className="text-xs font-medium">
          {view === "back" ? "Back" : "Front"}
        </span>
      </div>
    </div>
  );
};
