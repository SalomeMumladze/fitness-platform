import { AuthLayout } from "@/features/auth/components/layout";
import { ResetPasswordForm } from "../components/forms/ResetPasswordForm";

export const ResetPasswordPage = () => {
  return (
    <AuthLayout
      title="Reset your password"
      description="Create a new secure password for your account."
      formWidth={600}
      brand={{
        badge: "START YOUR FITNESS JOURNEY",
        title: "Your journey to a",
        highlightedTitle: "healthier you.",
        description:
          "Build healthy habits, stay consistent, and achieve your fitness goals with a platform designed around you.",
        benefits: [
          "Personalized fitness and nutrition plans",
          "Track calories, macros, and workouts",
          "Monitor your progress and reach your goals",
        ],
      }}
    >
      <ResetPasswordForm />
    </AuthLayout>
  );
};
