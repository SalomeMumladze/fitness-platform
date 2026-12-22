import {
  Dumbbell,
  Utensils,
  Droplets,
  HeartPulse,
  CalendarDays,
  Trophy,
  TrendingUp,
  Users,
  MessageCircle,
  Settings,
  ShieldCheck,
  UserRound,
  CreditCard,
  Bell,
  type LucideIcon,
} from "lucide-react";

import type { Category } from "../types/notification.types";

interface NotificationConfig {
  icon: LucideIcon;
  color: string;
  label: string;
  labelKa: string;
}

export const NOTIFICATION_CONFIG: Record<Category, NotificationConfig> = {
  WORKOUT: {
    icon: Dumbbell,
    color: "#1677ff",
    label: "Workout",
    labelKa: "ვარჯიში",
  },
  NUTRITION: {
    icon: Utensils,
    color: "#16a34a",
    label: "Nutrition",
    labelKa: "კვება",
  },
  HYDRATION: {
    icon: Droplets,
    color: "#0891b2",
    label: "Hydration",
    labelKa: "წყალი",
  },
  RECOVERY: {
    icon: HeartPulse,
    color: "#db2777",
    label: "Recovery",
    labelKa: "აღდგენა",
  },
  PROGRAM: {
    icon: CalendarDays,
    color: "#7c3aed",
    label: "Program",
    labelKa: "პროგრამა",
  },
  ACHIEVEMENT: {
    icon: Trophy,
    color: "#d97706",
    label: "Achievement",
    labelKa: "მიღწევა",
  },
  PROGRESS: {
    icon: TrendingUp,
    color: "#059669",
    label: "Progress",
    labelKa: "პროგრესი",
  },
  SOCIAL: {
    icon: Users,
    color: "#9333ea",
    label: "Social",
    labelKa: "სოციალური",
  },
  MESSAGE: {
    icon: MessageCircle,
    color: "#2563eb",
    label: "Message",
    labelKa: "მესიჯი",
  },
  SYSTEM: {
    icon: Settings,
    color: "#64748b",
    label: "System",
    labelKa: "სისტემა",
  },
  SECURITY: {
    icon: ShieldCheck,
    color: "#dc2626",
    label: "Security",
    labelKa: "უსაფრთხოება",
  },
  ACCOUNT: {
    icon: UserRound,
    color: "#4f46e5",
    label: "Account",
    labelKa: "ანგარიში",
  },
  SUBSCRIPTION: {
    icon: CreditCard,
    color: "#ca8a04",
    label: "Subscription",
    labelKa: "გამოწერა",
  },
  GENERAL: {
    icon: Bell,
    color: "#64748b",
    label: "General",
    labelKa: "ზოგადი",
  },
};

export const NOTIFICATION_PREVIEW_LIMIT = 8;
export const NOTIFICATION_PAGE_SIZE = 20;
