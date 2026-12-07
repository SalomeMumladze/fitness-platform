import { AuthLayout } from "@/features/auth/components/layout";
import { LoginForm } from "@/features/auth/components/forms/LoginForm";
import { SocialAuthButtons } from "../components/SocialAuthButtons";

export function LoginPage() {
  return (
    <AuthLayout
      title="Welcome back"
      description="Sign in to continue your fitness journey."
      formWidth={440}
      brand={{
        badge: "WELCOME BACK",
        title: "Every day is a new",
        highlightedTitle: "opportunity.",
        description:
          "Your goals, your progress, your journey. Pick up right where you left off.",
        benefits: [
          "Track your fitness progress",
          "Stay on top of your nutrition",
          "Achieve your personal goals",
        ],
      }}
    >
      <SocialAuthButtons />
      <LoginForm />
    </AuthLayout>
  );
}
