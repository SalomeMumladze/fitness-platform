import { Form } from "antd";
import { Target, Lightbulb } from "lucide-react";

import { StepHeader } from "@/components/StepHeader";
import { SelectionCards } from "@/components/SelectionCards";
import { InfoPanel } from "@/components/InfoPanel";

import { GoalTargetFields } from "./GoalTargetFields";
import { FocusAreas } from "./FocusAreas";

import { useFitnessGoal } from "@/features/onboarding/hooks/useFitnessGoal";
import { FITNESS_GOAL_OPTIONS } from "@/features/onboarding/constants/fitness-goal.constants";

export const FitnessGoalStep = () => {
  const { fitnessGoal, getFieldProps, changeGoal } = useFitnessGoal();

  return (
    <div className="mx-auto w-full max-w-2xl">
      <StepHeader
        icon={Target}
        title="What's your fitness goal?"
        description="Choose what you want to achieve so we can create a plan tailored to your goals."
      />

      <Form layout="vertical" component={false}>
        <Form.Item label="Primary goal" required {...getFieldProps("goal")}>
          <SelectionCards
            name="fitnessGoal.goal"
            label="Primary goal"
            options={FITNESS_GOAL_OPTIONS}
            value={fitnessGoal.goal}
            onChange={changeGoal}
            required
          />
        </Form.Item>

        <GoalTargetFields />

        <FocusAreas />

        <InfoPanel
          icon={Lightbulb}
          title="Small steps, lasting results"
          description="Your goals help us personalize your plan. You can update them as your fitness journey progresses."
        />
      </Form>
    </div>
  );
};
