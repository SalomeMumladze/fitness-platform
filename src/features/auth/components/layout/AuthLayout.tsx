import type { ReactNode } from "react";
import { Card } from "antd";

import { AuthBrandPanel, type AuthBrandPanelProps } from "./AuthBrandPanel";

interface AuthLayoutProps {
  children: ReactNode;
  brand: AuthBrandPanelProps;
  title: string;
  description?: string;
  formWidth?: number;
  showFooter?: boolean;
}

export function AuthLayout({
  children,
  brand,
  title,
  description,
  formWidth = 440,
  showFooter = true,
}: AuthLayoutProps) {
  return (
    <main className="min-h-dvh bg-slate-50 md:grid md:h-dvh md:grid-cols-2 md:overflow-hidden">
      <AuthBrandPanel {...brand} />

      <section className="relative isolate min-h-dvh overflow-x-hidden bg-linear-to-br from-bg-light via-bg-light to-bg-cream md:h-dvh md:min-h-0 md:overflow-y-auto md:overscroll-contain">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 -z-10 size-80 rounded-full bg-accent/20 blur-[100px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 -z-10 size-64 rounded-full bg-secondary/10 blur-[100px]"
        />

        <div className="flex min-h-dvh flex-col px-4 py-8 sm:px-8 md:min-h-full lg:px-10 xl:px-14">
          <div
            className="mx-auto my-auto w-full"
            style={{ maxWidth: formWidth }}
          >
            <Card>
              <header className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight text-dark-text">
                  {title}
                </h1>

                {description && (
                  <p className="mt-2 text-sm leading-6 text-light">
                    {description}
                  </p>
                )}
              </header>

              {children}
            </Card>
            {showFooter && (
              <footer className="mt-6 text-center text-xs leading-5 text-light">
                © {new Date().getFullYear()} FitTrack Pro. All rights reserved.
              </footer>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
