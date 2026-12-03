import { Form, Select, Alert } from "antd";

import { SelectionCards } from "@/components/SelectionCards";
import { useHealth } from "@/features/onboarding/hooks/useHealth";

import {
  HEALTH_ANSWER_OPTIONS,
  LIMITATION_OPTIONS,
} from "@/features/onboarding/constants/health.constants";

export const HealthLimitations = () => {
  const { health, getFieldProps, updateField, changeHealthAnswer } =
    useHealth();

  return (
    <section className="mb-6">
      <Form.Item
        label="Do you have any health conditions or physical limitations?"
        required
        {...getFieldProps("hasLimitations")}
      >
        <SelectionCards
          name="health.hasLimitations"
          label="Health limitations"
          options={HEALTH_ANSWER_OPTIONS}
          value={health.hasLimitations}
          onChange={changeHealthAnswer}
          vertical
          required
        />
      </Form.Item>

      {health.hasLimitations === "YES" && (
        <>
          <Form.Item
            label="Health conditions or limitations (Optional)"
            extra="Only share information you feel comfortable providing."
            {...getFieldProps("limitations")}
          >
            <Select
              mode="tags"
              size="large"
              className="w-full"
              placeholder="Select or enter your limitations"
              options={LIMITATION_OPTIONS}
              value={health.limitations}
              onChange={(value) => updateField("limitations", value)}
              tokenSeparators={[","]}
              allowClear
            />
          </Form.Item>

          <Alert
            type="warning"
            showIcon
            title="Your safety comes first"
            description="Consult a qualified healthcare professional before starting a new exercise or nutrition plan."
            className="rounded-xl!"
          />
        </>
      )}
    </section>
  );
};
