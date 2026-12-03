import { Form } from "antd";
import { HeartPulse, ShieldCheck } from "lucide-react";

import { StepHeader } from "@/components/StepHeader";
import { InfoPanel } from "@/components/InfoPanel";

import { HealthLimitations } from "./HealthLimitations";
import { LifestyleHabits } from "./LifestyleHabits";

export const HealthStep = () => (
  <div className="mx-auto w-full max-w-2xl">
    <StepHeader
      icon={HeartPulse}
      title="Your health and lifestyle"
      description="Tell us about your health and daily habits to help personalize your fitness experience."
    />

    <Form layout="vertical" component={false}>
      <HealthLimitations />

      <LifestyleHabits />

      <InfoPanel
        icon={ShieldCheck}
        title="Your health matters"
        description="Sharing health details is optional. This application does not provide medical advice or replace professional healthcare."
      />
    </Form>
  </div>
);
