import { Form } from "antd";

import { SelectionCards } from "@/components/SelectionCards";

import { useWorkoutExperience } from "@/features/onboarding/hooks/useWorkoutExperience";
import { WORKOUT_PLAN_OPTIONS } from "@/features/onboarding/constants/workout-experience.constants";

export const WorkoutPlanPreference = () => {
  const { workoutExperience, getFieldProps, changeWorkoutPlan } =
    useWorkoutExperience();

  const { wantsWorkoutPlan } = workoutExperience;

  const selectedValue =
    wantsWorkoutPlan === null ? null : wantsWorkoutPlan ? "YES" : "NO";

  return (
    <Form.Item
      label="Would you like a personalized workout plan?"
      required
      {...getFieldProps("wantsWorkoutPlan")}
    >
      <SelectionCards
        name="workoutExperience.wantsWorkoutPlan"
        label="Workout plan preference"
        options={WORKOUT_PLAN_OPTIONS}
        value={selectedValue}
        onChange={(value) => changeWorkoutPlan(value === "YES")}
        required
      />
    </Form.Item>
  );
};
