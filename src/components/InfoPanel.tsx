import type { LucideIcon } from "lucide-react";
import { ShieldCheck } from "lucide-react";

interface InfoPanelProps {
  title: string;
  description: string;
  icon?: LucideIcon;
}

export const InfoPanel = ({
  title,
  description,
  icon: Icon = ShieldCheck,
}: InfoPanelProps) => (
  <div className="flex items-start gap-3 rounded-xl border border-border-light bg-bg-muted p-4">
    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary">
      <Icon size={22} strokeWidth={1.8} />
    </div>

    <div>
      <h4 className="mb-1 text-sm font-semibold text-dark-text">{title}</h4>

      <p className="text-xs leading-relaxed text-medium">{description}</p>
    </div>
  </div>
);
