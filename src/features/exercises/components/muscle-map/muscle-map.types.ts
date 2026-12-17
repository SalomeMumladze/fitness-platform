import type { ComponentType, SVGProps } from "react";
import type { MUSCLE_LABELS } from "./muscle-map.constants";
import type { MuscleOption } from "./MuscleMapFigure";

export type MuscleId = keyof typeof MUSCLE_LABELS;

export type MuscleGender = "male" | "female";

export type MuscleMode = "basic" | "advanced";

export type MuscleView = "front" | "back";

export type MuscleSvg = ComponentType<SVGProps<SVGSVGElement>>;

export interface MuscleMapProps {
  muscles: readonly MuscleOption[];

  value?: string[];
  onChange?: (muscles: string[]) => void;

  defaultGender?: MuscleGender;
  defaultMode?: MuscleMode;
  defaultView?: MuscleView;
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
