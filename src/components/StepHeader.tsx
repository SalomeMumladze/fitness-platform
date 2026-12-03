import type { LucideIcon } from "lucide-react";

interface StepHeaderProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const StepHeader = ({
  title,
  description,
  icon: Icon,
}: StepHeaderProps) => (
  <header className="mb-8">
    <div className="flex flex-col items-center gap-2 sm:flex-row sm:items-center sm:gap-4">
      <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary-light text-primary">
        <Icon size={28} strokeWidth={1.8} />
      </div>

      <h2 className="mb-2 text-2xl font-bold tracking-tight text-dark-text sm:text-3xl">
        {title}
      </h2>
    </div>

    <p className="max-w-lg text-sm leading-relaxed text-light">{description}</p>
  </header>
);
