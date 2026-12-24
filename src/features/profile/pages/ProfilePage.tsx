import { Alert, Button, Skeleton, Tabs, Typography } from "antd";

import {
  UserRound,
  Target,
  Activity,
  Dumbbell,
  Utensils,
  HeartPulse,
} from "lucide-react";

import {
  useGetProfileQuery,
  useGetProfileMetricsQuery,
} from "../api/profile.api";

import { ProfileHeader } from "../components/ProfileHeader";
import { ProfileMetrics } from "../components/ProfileMetrics";

import { AccountInfoForm } from "../components/forms/AccountInfoForm";
import { PersonalInfoForm } from "../components/forms/PersonalInfoForm";
import { FitnessGoalForm } from "../components/forms/FitnessGoalForm";
import { ActivityForm } from "../components/forms/ActivityForm";
import { WorkoutPreferencesForm } from "../components/forms/WorkoutPreferencesForm";
import { NutritionPreferencesForm } from "../components/forms/NutritionPreferencesForm";
import { HealthForm } from "../components/forms/HealthForm";

const ProfilePage = () => {
  const { data: profile, isLoading, isError, refetch } = useGetProfileQuery();

  const {
    data: metrics,
    isError: isMetricsError,
    refetch: refetchMetrics,
  } = useGetProfileMetricsQuery();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton active avatar paragraph={{ rows: 2 }} />
        <Skeleton active paragraph={{ rows: 6 }} />
      </div>
    );
  }

  if (isError || !profile) {
    return (
      <Alert
        type="error"
        showIcon
        title="Unable to load your profile."
        action={<Button onClick={() => refetch()}>Retry</Button>}
      />
    );
  }

  const items = [
    {
      key: "personal",
      label: "Personal information",
      icon: <UserRound size={16} />,
      children: (
        <div className="grid gap-4">
          <AccountInfoForm profile={profile} />
          <PersonalInfoForm profile={profile} />
        </div>
      ),
    },
    {
      key: "goals",
      label: "Fitness goals",
      icon: <Target size={16} />,
      children: <FitnessGoalForm profile={profile} />,
    },
    {
      key: "activity",
      label: "Activity",
      icon: <Activity size={16} />,
      children: <ActivityForm profile={profile} />,
    },
    {
      key: "workout",
      label: "Workout",
      icon: <Dumbbell size={16} />,
      children: (
        <WorkoutPreferencesForm preferences={profile.workoutPreferences} />
      ),
    },
    {
      key: "nutrition",
      label: "Nutrition",
      icon: <Utensils size={16} />,
      children: (
        <NutritionPreferencesForm preferences={profile.nutritionPreferences} />
      ),
    },
    {
      key: "health",
      label: "Health",
      icon: <HeartPulse size={16} />,
      children: <HealthForm health={profile.healthProfile} />,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl grid gap-6">
      <div>
        <Typography.Title level={2} className="mb-1!">
          My Profile
        </Typography.Title>

        <Typography.Text type="secondary">
          Manage your personal information, goals and preferences.
        </Typography.Text>
      </div>

      <ProfileHeader user={profile.user} />

      {metrics && (
        <ProfileMetrics
          metrics={metrics}
          imperial={profile.measurementSystem === "IMPERIAL"}
        />
      )}

      {isMetricsError && (
        <Alert
          type="warning"
          title="Unable to load body metrics."
          action={<Button onClick={() => refetchMetrics()}>Retry</Button>}
        />
      )}

      <Tabs defaultActiveKey="personal" items={items} />
    </div>
  );
};

export default ProfilePage;
