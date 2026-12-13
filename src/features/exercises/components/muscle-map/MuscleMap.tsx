
import { useState } from "react";
import { Button, Tag } from "antd";
import { RotateCcw } from "lucide-react";

import { MuscleMapFigure } from "./MuscleMapFigure";
import { MuscleMapControls } from "./MuscleMapControls";

import { MUSCLE_MAP_ASSETS } from "./muscle-map.assets";
import { MUSCLE_LABELS } from "./muscle-map.constants";

import type {
  MuscleId,
  MuscleGender,
  MuscleMode,
  MuscleView,
  MuscleMapProps,
} from "./muscle-map.types";

import "./muscle-map.css";

export const MuscleMap = ({
  value,
  onChange,
  defaultGender = "female",
  defaultMode = "basic",
  defaultView = "front",
  className = "",
}: MuscleMapProps) => {
  const [gender, setGender] =
    useState<MuscleGender>(defaultGender);

  const [mode, setMode] =
    useState<MuscleMode>(defaultMode);

  const [view, setView] =
    useState<MuscleView>(defaultView);

  const [internalValue, setInternalValue] =
    useState<MuscleId[]>([]);

  const selectedMuscles = value ?? internalValue;

  const SvgComponent =
    MUSCLE_MAP_ASSETS[gender][mode][view];

  const updateSelection = (muscles: MuscleId[]) => {
    if (value === undefined) {
      setInternalValue(muscles);
    }

    onChange?.(muscles);
  };

  const toggleMuscle = (muscle: MuscleId) => {
    const nextMuscles = selectedMuscles.includes(muscle)
      ? selectedMuscles.filter((item) => item !== muscle)
      : [...selectedMuscles, muscle];

    updateSelection(nextMuscles);
  };

  const handleModeChange = (nextMode: MuscleMode) => {
    if (nextMode === mode) return;

    setMode(nextMode);
    updateSelection([]);
  };

  const resetSelection = () => {
    updateSelection([]);
  };

  return (
    <section
      className={`flex min-w-0 flex-col gap-4 ${className}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold">
            Muscle Groups
          </h3>

          <p className="text-sm text-neutral-500">
            Select muscles to explore exercises.
          </p>
        </div>

        <Button
          type="text"
          size="small"
          icon={<RotateCcw size={15} />}
          disabled={!selectedMuscles.length}
          onClick={resetSelection}
        >
          Reset
        </Button>
      </div>

      {/* Controls */}
      <MuscleMapControls
        gender={gender}
        mode={mode}
        view={view}
        onGenderChange={setGender}
        onModeChange={handleModeChange}
        onViewChange={setView}
      />

      {/* Anatomy */}
      <MuscleMapFigure
        key={`${gender}-${mode}-${view}`}
        component={SvgComponent}
        selectedMuscles={selectedMuscles}
        onSelect={toggleMuscle}
      />

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 text-xs text-neutral-500">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-neutral-400" />
          Available
        </div>

        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-orange-400" />
          Hovered
        </div>

        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-red-500" />
          Selected
        </div>
      </div>

      {/* Selected muscles */}
      <div className="flex flex-col gap-2 border-t border-neutral-200 pt-4 dark:border-neutral-800">
        <h4 className="text-sm font-medium">
          Selected muscles ({selectedMuscles.length})
        </h4>

        <div className="flex flex-wrap gap-2">
          {selectedMuscles.length > 0 ? (
            selectedMuscles.map((muscle) => (
              <Tag
                key={muscle}
                color="red"
                closable
                className="m-0!"
                onClose={(event) => {
                  event.preventDefault();
                  toggleMuscle(muscle);
                }}
              >
                {MUSCLE_LABELS[muscle]}
              </Tag>
            ))
          ) : (
            <span className="text-sm text-neutral-400">
              No muscles selected.
            </span>
          )}
        </div>
      </div>
    </section>
  );
};
