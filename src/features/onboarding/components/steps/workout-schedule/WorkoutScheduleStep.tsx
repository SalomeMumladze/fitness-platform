import { Form } from "antd";
import { CalendarDays, Lightbulb } from "lucide-react";

import { StepHeader } from "@/components/StepHeader";
import { SelectionCards } from "@/components/SelectionCards";
import { InfoPanel } from "@/components/InfoPanel";

import { WorkoutFrequency } from "./WorkoutFrequency";
import { WorkoutEquipment } from "./WorkoutEquipment";

import { useWorkoutSchedule } from "@/features/onboarding/hooks/useWorkoutSchedule";
import { LOCATION_OPTIONS } from "@/features/onboarding/constants/workout-schedule.constants";

export const WorkoutScheduleStep = () => {
  const { schedule, wantsWorkoutPlan, getFieldProps, changeLocation } =
    useWorkoutSchedule();

  return (
    <div className="mx-auto w-full max-w-2xl">
      <StepHeader
        icon={CalendarDays}
        title="Build your workout routine"
        description="Tell us when, where and how long you prefer to train."
      />

      {wantsWorkoutPlan === false ? (
        <InfoPanel
          title="Workout plan disabled"
          description="You can configure your workout schedule later."
        />
      ) : (
        <Form layout="vertical" component={false}>
          <Form.Item
            label="Where do you prefer to work out?"
            required
            {...getFieldProps("location")}
          >
            <SelectionCards
              name="workoutSchedule.location"
              label="Workout location"
              options={LOCATION_OPTIONS}
              value={schedule.location}
              onChange={changeLocation}
              vertical
              required
            />
          </Form.Item>

          <WorkoutFrequency />

          <WorkoutEquipment />

          <InfoPanel
            icon={Lightbulb}
            title="Consistency over intensity"
            description="Choose a realistic workout schedule that you can maintain over time."
          />
        </Form>
      )}
    </div>
  );
};
