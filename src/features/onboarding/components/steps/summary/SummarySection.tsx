import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface SummarySectionProps {
  title: string;
  icon: LucideIcon;
  children: ReactNode;
}

export const SummarySection = ({
  title,
  icon: Icon,
  children,
}: SummarySectionProps) => (
  <section className="overflow-hidden rounded-xl border border-border bg-bg-surface">
    <div className="flex items-center gap-3 border-b border-border-light bg-bg-muted px-4 py-3">
      <div className="flex size-9 items-center justify-center rounded-lg bg-primary-light text-primary">
        <Icon size={18} />
      </div>

      <h3 className="text-sm font-semibold text-dark-text">
        {title}
      </h3>
    </div>

    <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2">
      {children}
    </div>
  </section>
);