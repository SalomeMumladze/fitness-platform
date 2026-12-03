import { Form } from "antd";

import { SelectionCards } from "@/components/SelectionCards";
import { MultiSelectChips } from "@/components/MultiSelectChips";

import { useWorkoutExperience } from "@/features/onboarding//hooks/useWorkoutExperience";

import {
  EXPERIENCE_OPTIONS,
  WORKOUT_TYPE_OPTIONS,
} from "@/features/onboarding//constants/workout-experience.constants";

export const WorkoutPreferences = () => {
  const { workoutExperience, getFieldProps, updateField } =
    useWorkoutExperience();

  return (
    <div className="mb-2">
      <div className="mb-5 border-b border-border-light pb-3">
        <h3 className="text-base font-semibold text-dark-text">
          Your workout preferences
        </h3>

        <p className="mt-1 text-xs text-light">
          Help us understand your fitness background.
        </p>
      </div>

      <Form.Item
        label="Workout experience"
        required
        extra="Choose the level that best matches your experience."
        {...getFieldProps("experience")}
      >
        <SelectionCards
          name="workoutExperience.experience"
          label="Workout experience"
          options={EXPERIENCE_OPTIONS}
          value={workoutExperience.experience}
          onChange={(value) => updateField("experience", value)}
          list
          required
        />
      </Form.Item>

      <Form.Item
        label={
          <div className="flex items-center gap-2">
            <span>Preferred workout types</span>

            <span className="rounded-md bg-bg-muted px-2 py-0.5 text-xs font-normal text-light">
              Optional
            </span>
          </div>
        }
        extra="Select the types of workouts you enjoy."
        {...getFieldProps("preferredTypes")}
      >
        <MultiSelectChips
          label="Preferred workout types"
          options={WORKOUT_TYPE_OPTIONS}
          value={workoutExperience.preferredTypes}
          exclusiveValue="NO_PREFERENCE"
          onChange={(value) => updateField("preferredTypes", value)}
        />
      </Form.Item>
    </div>
  );
};
