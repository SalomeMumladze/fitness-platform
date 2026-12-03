import { Form } from "antd";

import { MultiSelectChips } from "@/components/MultiSelectChips";

import { useWorkoutSchedule } from "@/features/onboarding/hooks/useWorkoutSchedule";
import { EQUIPMENT_OPTIONS } from "@/features/onboarding/constants/workout-schedule.constants";

export const WorkoutEquipment = () => {
  const { schedule, getFieldProps, updateField } = useWorkoutSchedule();

  if (!schedule.location) return null;

  return (
    <Form.Item
      label="Available equipment (Optional)"
      extra="Select the equipment you have access to."
      {...getFieldProps("equipment")}
    >
      <MultiSelectChips
        label="Available equipment"
        options={EQUIPMENT_OPTIONS}
        value={schedule.equipment}
        exclusiveValue="NONE"
        onChange={(value) => updateField("equipment", value)}
      />
    </Form.Item>
  );
};
