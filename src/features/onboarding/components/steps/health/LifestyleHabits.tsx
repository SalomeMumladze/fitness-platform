import { Form, InputNumber } from "antd";
import { Moon, Droplets } from "lucide-react";

import { useHealth } from "@/features/onboarding/hooks/useHealth";

export const LifestyleHabits = () => {
  const { health, getFieldProps, updateField } = useHealth();

  return (
    <section className="mb-2">
      <div className="mb-5 border-b border-border-light pb-3">
        <h3 className="text-base font-semibold text-dark-text">
          Daily lifestyle habits
        </h3>

        <p className="mt-1 text-xs text-light">
          Help us understand your recovery and hydration habits.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
        <Form.Item
          label="Average sleep (Optional)"
          htmlFor="sleepHours"
          extra="Average hours of sleep per night."
          {...getFieldProps("sleepHours")}
        >
          <InputNumber
            id="sleepHours"
            size="large"
            className="w-full!"
            controls={false}
            min={0}
            max={24}
            step={0.5}
            precision={1}
            placeholder="e.g. 7.5"
            prefix={<Moon size={18} className="text-purple" />}
            suffix={<span className="text-light">hrs</span>}
            value={health.sleepHours}
            onChange={(value) => updateField("sleepHours", value)}
          />
        </Form.Item>

        <Form.Item
          label="Daily water intake (Optional)"
          htmlFor="waterIntake"
          extra="Average amount of water you drink per day."
          {...getFieldProps("waterIntake")}
        >
          <InputNumber
            id="waterIntake"
            size="large"
            className="w-full!"
            controls={false}
            min={0}
            step={0.25}
            precision={2}
            placeholder="e.g. 2"
            prefix={<Droplets size={18} className="text-water" />}
            suffix={<span className="text-light">L</span>}
            value={health.waterIntake}
            onChange={(value) => updateField("waterIntake", value)}
          />
        </Form.Item>
      </div>
    </section>
  );
};
