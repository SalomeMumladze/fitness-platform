import type { ComponentType, SVGProps } from "react";
import type { MUSCLE_LABELS } from "./muscle-map.constants";

export type MuscleId = keyof typeof MUSCLE_LABELS;

export type MuscleGender = "male" | "female";

export type MuscleMode = "basic" | "advanced";

export type MuscleView = "front" | "back";

export type MuscleSvg = ComponentType<SVGProps<SVGSVGElement>>;

export interface MuscleMapProps {
  value?: MuscleId[];
  onChange?: (muscles: MuscleId[]) => void;

  defaultGender?: MuscleGender;
  defaultMode?: MuscleMode;
  defaultView?: MuscleView;

  className?: string;
}

export interface MuscleMapFigureProps {
  component: MuscleSvg;
  selectedMuscles: MuscleId[];
  onSelect: (muscle: MuscleId) => void;
}

export interface MuscleMapControlsProps {
  gender: MuscleGender;
  mode: MuscleMode;
  view: MuscleView;

  onGenderChange: (gender: MuscleGender) => void;
  onModeChange: (mode: MuscleMode) => void;
  onViewChange: (view: MuscleView) => void;
}
