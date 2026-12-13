import MaleFront from "./assets/male-front.svg?react";
import MaleBack from "./assets/male-back.svg?react";

import FemaleFront from "./assets/female-front.svg?react";
import FemaleBack from "./assets/female-back.svg?react";

import AdvancedMaleFront from "./assets/advanced-male-front.svg?react";
import AdvancedMaleBack from "./assets/advanced-male-back.svg?react";

import AdvancedFemaleFront from "./assets/advanced-female-front.svg?react";
import AdvancedFemaleBack from "./assets/advanced-female-back.svg?react";

import type {
  MuscleGender,
  MuscleMode,
  MuscleView,
  MuscleSvg,
} from "./muscle-map.types";

type MuscleMapAssets = Record<
  MuscleGender,
  Record<MuscleMode, Record<MuscleView, MuscleSvg>>
>;

export const MUSCLE_MAP_ASSETS: MuscleMapAssets = {
  male: {
    basic: {
      front: MaleFront,
      back: MaleBack,
    },
    advanced: {
      front: AdvancedMaleFront,
      back: AdvancedMaleBack,
    },
  },
  female: {
    basic: {
      front: FemaleFront,
      back: FemaleBack,
    },
    advanced: {
      front: AdvancedFemaleFront,
      back: AdvancedFemaleBack,
    },
  },
};
