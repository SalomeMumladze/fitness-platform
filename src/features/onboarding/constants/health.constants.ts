import { CheckCircle2, XCircle, ShieldQuestion } from "lucide-react";

import type { HealthAnswer } from "../types/onboarding.types";
import type { SelectionOption } from "@/components/SelectionCards";

export const HEALTH_ANSWER_OPTIONS = [
  {
    value: "YES",
    label: "Yes",
    icon: CheckCircle2,
  },
  {
    value: "NO",
    label: "No",
    icon: XCircle,
  },
  {
    value: "UNDISCLOSED",
    label: "Prefer not to say",
    icon: ShieldQuestion,
  },
] satisfies SelectionOption<HealthAnswer>[];

export const LIMITATION_OPTIONS = [
  "Back pain",
  "Knee pain",
  "Joint pain",
  "Previous injury",
  "Limited mobility",
  "Heart condition",
  "High blood pressure",
  "Respiratory condition",
  "Pregnancy",
  "Postpartum recovery",
].map((value) => ({ value, label: value }));
