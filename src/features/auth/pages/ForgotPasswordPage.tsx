import { ForgotPasswordForm } from "../components/forms/ForgotPasswordForm";
import { AuthLayout } from "@/features/auth/components/layout";

export const ForgotPasswordPage = () => {
  return (
    <AuthLayout
      title=" Forgot password?"
      description="Enter your email address to reset your password."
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
      <ForgotPasswordForm />
    </AuthLayout>
  );
};
