import { AuthLayout } from "@/features/auth/components/layout";
import { RegisterForm } from "@/features/auth/components/forms/RegisterForm";
import { SocialAuthButtons } from "../components/SocialAuthButtons";

export function RegisterPage() {
  return (
    <AuthLayout
      title="Create your account"
      description="Start building healthier habits today."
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
      <SocialAuthButtons />
      <RegisterForm />
    </AuthLayout>
  );
}
