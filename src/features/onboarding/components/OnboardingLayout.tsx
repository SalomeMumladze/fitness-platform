import type { PropsWithChildren } from "react";

import { Typography } from "antd";

import { OnboardingProgress } from "./OnboardingProgress";

interface OnboardingLayoutProps extends PropsWithChildren {
  currentStep: number;
  progress: number;
}

export const OnboardingLayout = ({
  children,
  currentStep,
  progress,
}: OnboardingLayoutProps) => {
  return (
    <div className="flex min-h-dvh flex-col bg-[#F7F7F7]">
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 lg:flex-row lg:gap-12 lg:p-10">
        <aside className="w-full shrink-0 lg:w-72">
          <div className="lg:sticky lg:top-28">
            <div className="mb-8 hidden lg:block">
              <Typography.Title level={3}>Get started</Typography.Title>

              <Typography.Text type="secondary">
                Let's personalize your fitness journey.
              </Typography.Text>
            </div>

            <OnboardingProgress currentStep={currentStep} progress={progress} />
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="mx-auto w-full max-w-2xl rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};
