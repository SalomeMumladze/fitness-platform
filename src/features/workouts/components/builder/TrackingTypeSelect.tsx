import { Select } from "antd";

import type { ExerciseTrackingType } from "../../../exercises/constants/exercise-tracking.constants";

interface TrackingTypeSelectProps {
  value: ExerciseTrackingType;
  disabled?: boolean;
  onChange: (value: ExerciseTrackingType) => void;
}

const OPTIONS: {
  label: string;
  value: ExerciseTrackingType;
}[] = [
  { label: "Weight & Reps", value: "WEIGHT_REPS" },
  { label: "Reps Only", value: "REPS" },
  { label: "Time Only", value: "DURATION" },
  { label: "Distance & Time (Cardio)", value: "DISTANCE_DURATION" },
  { label: "Weight & Time", value: "WEIGHT_DURATION" },
  { label: "Weight & Distance", value: "WEIGHT_DISTANCE" },
  { label: "Assisted Weight & Reps", value: "ASSISTED_WEIGHT_REPS" },
  { label: "Weighted Bodyweight", value: "WEIGHTED_BODYWEIGHT" },
];

export function TrackingTypeSelect({
  value,
  disabled,
  onChange,
}: TrackingTypeSelectProps) {
  return (
    <Select<ExerciseTrackingType>
      value={value}
      options={OPTIONS}
      disabled={disabled}
      onChange={onChange}
      className="w-full"
    />
  );
}
