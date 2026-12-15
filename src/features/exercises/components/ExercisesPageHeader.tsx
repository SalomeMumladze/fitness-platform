import { Dumbbell, Layers3, Heart, ChevronRight } from "lucide-react";

interface ExercisesPageHeaderProps {
  totalExercises: number;
  totalMuscleGroups?: number;
  totalFavorites?: number;
}

export const ExercisesPageHeader = ({
  totalExercises,
  totalMuscleGroups,
  totalFavorites,
}: ExercisesPageHeaderProps) => {
  const stats = [
    {
      label: "Exercises",
      value: totalExercises,
      icon: Dumbbell,
      iconClassName: "text-emerald-600",
    },
    {
      label: "Muscle Groups",
      value: totalMuscleGroups,
      icon: Layers3,
      iconClassName: "text-teal-600",
    },
    {
      label: "Favorites",
      value: totalFavorites,
      icon: Heart,
      iconClassName: "text-rose-500",
    },
  ];

  return (
    <header className="flex flex-col gap-6 pb-5 lg:flex-row lg:items-center lg:justify-between rounded-xl bg-white px-4 py-3">
      <div className="min-w-0 space-y-2">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-sm text-slate-500"
        >
          <span>Training</span>

          <ChevronRight size={14} />

          <span aria-current="page" className="font-medium text-slate-700">
            Exercises
          </span>
        </nav>

        <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
          Exercise Library
        </h1>

        <p className="text-sm leading-relaxed text-slate-500">
          Explore exercises, discover muscle groups and build your workout.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {stats.map(({ label, value, icon: Icon, iconClassName }) => (
          <div
            key={label}
            className="
                flex min-w-0 flex-col items-center gap-2
                rounded-xl border border-slate-200
                bg-white px-3 py-4
                sm:min-w-35
                sm:flex-row sm:justify-center sm:px-5
              "
          >
            <Icon
              size={24}
              strokeWidth={1.8}
              className={`shrink-0 ${iconClassName}`}
            />

            <div className="text-center sm:text-left">
              <div className="text-xl font-bold leading-tight text-slate-900">
                {value?.toLocaleString() ?? "—"}
              </div>

              <div className="mt-1 text-xs text-slate-500">{label}</div>
            </div>
          </div>
        ))}
      </div>
    </header>
  );
};
