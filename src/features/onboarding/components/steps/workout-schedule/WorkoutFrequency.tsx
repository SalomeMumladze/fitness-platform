import { Form } from "antd";

import { NumberSelection } from "@/components/NumberSelection";
import { MultiSelectChips } from "@/components/MultiSelectChips";

import { useWorkoutSchedule } from "@/features/onboarding/hooks/useWorkoutSchedule";

import {
  WORKOUT_DAYS,
  DURATION_OPTIONS,
  WEEKDAY_OPTIONS,
} from "@/features/onboarding/constants/workout-schedule.constants";

export const WorkoutFrequency = () => {
  const { schedule, getFieldProps, updateField, changeDaysPerWeek } =
    useWorkoutSchedule();

  return (
    <section className="mb-2">
      <div className="mb-5 border-b border-border-light pb-3">
        <h3 className="text-base font-semibold text-dark-text">
          Training schedule
        </h3>

        <p className="mt-1 text-xs text-light">
          Choose a schedule that fits your lifestyle.
        </p>
      </div>

      <Form.Item
        label="Workout days per week"
        required
        {...getFieldProps("daysPerWeek")}
      >
        <NumberSelection
          name="workoutSchedule.daysPerWeek"
          label="Workout days per week"
          options={WORKOUT_DAYS}
          value={schedule.daysPerWeek}
          onChange={changeDaysPerWeek}
        />
      </Form.Item>

      <Form.Item
        label="Workout duration"
        required
        extra="How much time can you dedicate to each workout?"
        {...getFieldProps("duration")}
      >
        <NumberSelection
          name="workoutSchedule.duration"
          label="Workout duration"
          options={DURATION_OPTIONS}
          value={schedule.duration}
          formatLabel={(value) => `${value}m`}
          onChange={(value) => updateField("duration", value)}
        />
      </Form.Item>

      {schedule.daysPerWeek !== null && (
        <Form.Item
          label="Preferred training days (Optional)"
          extra={`Select up to ${schedule.daysPerWeek} days.`}
          {...getFieldProps("preferredDays")}
        >
          <MultiSelectChips
            label="Preferred training days"
            options={WEEKDAY_OPTIONS}
            value={schedule.preferredDays}
            onChange={(days) => {
              if (days.length <= schedule.daysPerWeek!) {
                updateField("preferredDays", days);
              }
            }}
          />
        </Form.Item>
      )}
    </section>
  );
};
