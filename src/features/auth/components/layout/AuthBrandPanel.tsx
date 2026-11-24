import { CheckCircleFilled } from "@ant-design/icons";

export interface AuthBrandPanelProps {
  badge: string;
  title: string;
  highlightedTitle: string;
  description: string;
  benefits: readonly string[];
}

export function AuthBrandPanel({
  badge,
  title,
  highlightedTitle,
  description,
  benefits,
}: AuthBrandPanelProps) {
  return (
    <aside className="relative hidden h-dvh overflow-hidden bg-navy md:flex md:flex-col">
      <img
        src="src/assets/svg/auth-background.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center opacity-40"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-br from-navy/95 via-primary/65 to-navy/95"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-secondary/20 blur-[120px]"
      />

      <div className="relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto px-8 py-8 xl:px-12 2xl:px-16">
        <div className="my-auto">
          <img
            src="src/assets/logo/fittrack-logo-light.svg"
            alt="FitTrack Pro"
            className={`h-14 w-auto  `}
          />
          <div className="max-w-xl">
            <div className="mb-6 inline-flex rounded-full border border-accent/25 bg-accent/10 px-4 py-2 text-xs font-semibold tracking-widest text-accent">
              {badge}
            </div>

            <h2 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-white xl:text-6xl">
              {title}

              <span className="mt-1 block text-accent">{highlightedTitle}</span>
            </h2>

            <p className="mb-10 max-w-md text-base leading-7 text-white/75 xl:text-lg">
              {description}
            </p>

            <ul className="space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-accent/15 bg-accent/10 text-accent">
                    <CheckCircleFilled
                      aria-hidden="true"
                      className="text-base"
                    />
                  </div>

                  <span className="text-sm leading-6 text-white/90">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </aside>
  );
}
