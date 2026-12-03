import { Ruler, Scale, Percent } from "lucide-react";

import { usePersonalInfo } from "@/features/onboarding/hooks/usePersonalInfo";
import { MeasurementField } from "./MeasurementField";

export const BodyMeasurements = () => {
  const { isMetric } = usePersonalInfo();

  return (
    <div className="mb-2">
      <div className="mb-5 border-b border-border-light pb-3">
        <h3 className="text-base font-semibold text-dark-text">
          Body measurements
        </h3>

        <p className="mt-1 text-xs text-light">
          Enter your current body measurements.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
        <MeasurementField
          name="height"
          label="Height"
          icon={Ruler}
          unit={isMetric ? "cm" : "in"}
          placeholder={isMetric ? "e.g. 170" : "e.g. 67"}
          required
        />

        <MeasurementField
          name="weight"
          label="Current weight"
          icon={Scale}
          unit={isMetric ? "kg" : "lb"}
          placeholder={isMetric ? "e.g. 65" : "e.g. 143"}
          required
        />
      </div>

      <MeasurementField
        name="bodyFatPercentage"
        label={
          <div className="flex items-center gap-2">
            <span>Body fat percentage</span>

            <span className="rounded-md bg-bg-muted px-2 py-0.5 text-xs font-normal text-light">
              Optional
            </span>
          </div>
        }
        icon={Percent}
        unit="%"
        placeholder="Enter body fat percentage"
        extra="You can skip this field if you're unsure."
        precision={1}
        max={100}
      />
    </div>
  );
};
