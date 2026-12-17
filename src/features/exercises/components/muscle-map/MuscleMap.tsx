import { useState } from "react";
import { Button, Tag } from "antd";

import { MuscleMapFigure } from "./MuscleMapFigure";
import { MuscleMapControls } from "./MuscleMapControls";

import { MUSCLE_MAP_ASSETS } from "./muscle-map.assets";

import type {
  MuscleGender,
  MuscleMode,
  MuscleView,
  MuscleMapProps,
} from "./muscle-map.types";

import "./muscle-map.css";

export const MuscleMap = ({
  muscles,
  value,
  onChange,
  defaultGender = "female",
  defaultMode = "basic",
  defaultView = "front",
}: MuscleMapProps) => {
  const [gender, setGender] = useState<MuscleGender>(defaultGender);
  const [mode, setMode] = useState<MuscleMode>(defaultMode);
  const [view, setView] = useState<MuscleView>(defaultView);

  const [internalValue, setInternalValue] = useState<string[]>([]);

  const selectedMuscles = value ?? internalValue;

  const SvgComponent = MUSCLE_MAP_ASSETS[gender][mode][view];

  const handleChange = (next: string[]) => {
    if (value === undefined) {
      setInternalValue(next);
    }

    onChange?.(next);
  };

  const removeMuscle = (slug: string) => {
    handleChange(selectedMuscles.filter((muscle) => muscle !== slug));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Muscle anatomy</h3>

        <Button
          type="text"
          size="small"
          disabled={!selectedMuscles.length}
          onClick={() => handleChange([])}
        >
          Clear
        </Button>
      </div>

      <MuscleMapControls
        gender={gender}
        mode={mode}
        view={view}
        onGenderChange={setGender}
        onModeChange={setMode}
        onViewChange={setView}
      />

      <MuscleMapFigure
        component={SvgComponent}
        mode={mode}
        muscles={muscles}
        selectedMuscles={selectedMuscles}
        onChange={handleChange}
      />

      {selectedMuscles.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedMuscles.map((slug) => (
            <Tag
              key={slug}
              color="blue"
              closable
              className="m-0!"
              onClose={() => removeMuscle(slug)}
            >
              {muscles.find((muscle) => muscle.slug === slug)?.name ?? slug}
            </Tag>
          ))}
        </div>
      )}
    </div>
  );
};
