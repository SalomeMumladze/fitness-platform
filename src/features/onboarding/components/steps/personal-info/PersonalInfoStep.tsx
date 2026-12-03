import { DatePicker, Form } from "antd";
import { CalendarDays, UserRound } from "lucide-react";
import dayjs from "dayjs";

import { StepHeader } from "@/components/StepHeader";
import { SelectionCards } from "@/components/SelectionCards";
import { InfoPanel } from "@/components/InfoPanel";
import { BodyMeasurements } from "./BodyMeasurements";

import { usePersonalInfo } from "@/features/onboarding/hooks/usePersonalInfo";

import {
  MEASUREMENT_OPTIONS,
  SEX_OPTIONS,
} from "@/features/onboarding/constants/personal-info.constants";

export const PersonalInfoStep = () => {
  const { personalInfo, getFieldProps, updateField, changeMeasurementSystem } =
    usePersonalInfo();

  return (
    <div className="mx-auto w-full max-w-2xl">
      <StepHeader
        icon={UserRound}
        title="Tell us about yourself"
        description="Help us personalize your fitness and nutrition plan based on your body and individual needs."
      />

      <Form layout="vertical" component={false}>
        <Form.Item
          label="Measurement system"
          {...getFieldProps("measurementSystem")}
        >
          <SelectionCards
            name="personalInfo.measurementSystem"
            label="Measurement system"
            options={MEASUREMENT_OPTIONS}
            value={personalInfo.measurementSystem}
            onChange={changeMeasurementSystem}
          />
        </Form.Item>

        <Form.Item
          label="Date of birth"
          htmlFor="dateOfBirth"
          required
          extra="Used to calculate your age and daily energy needs."
          {...getFieldProps("dateOfBirth")}
        >
          <DatePicker
            id="dateOfBirth"
            size="large"
            className="w-full"
            format="DD/MM/YYYY"
            placeholder="DD/MM/YYYY"
            suffixIcon={<CalendarDays size={18} className="text-xlight" />}
            value={
              personalInfo.dateOfBirth ? dayjs(personalInfo.dateOfBirth) : null
            }
            maxDate={dayjs().subtract(18, "year")}
            defaultPickerValue={dayjs().subtract(25, "year")}
            onChange={(date) =>
              updateField("dateOfBirth", date?.format("YYYY-MM-DD") ?? null)
            }
          />
        </Form.Item>

        <Form.Item
          label="Sex for metabolic calculation"
          required
          extra="Helps us estimate your metabolic needs."
          {...getFieldProps("biologicalSex")}
        >
          <SelectionCards
            name="personalInfo.biologicalSex"
            label="Sex for metabolic calculation"
            options={SEX_OPTIONS}
            value={personalInfo.biologicalSex}
            onChange={(value) => updateField("biologicalSex", value)}
            vertical
            required
          />
        </Form.Item>

        <BodyMeasurements />

        <InfoPanel
          title="Why we ask for this information"
          description="Your body measurements help us estimate your nutritional needs and personalize your fitness plan."
        />
      </Form>
    </div>
  );
};
