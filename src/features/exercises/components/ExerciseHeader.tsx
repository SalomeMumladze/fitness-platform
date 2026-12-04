import { Dumbbell } from "lucide-react";

interface ExerciseHeaderProps {
  total: number;
  used: number;
}

export const ExerciseHeader = ({ total, used }: ExerciseHeaderProps) => {
  return (
    <div className="flex items-center gap-4">
      <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
        <Dumbbell size={24} />
      </div>

      <div>
        <h1 className="text-2xl font-bold ">Exercise Library</h1>

        <p className="mt-1 text-sm ">
          {total} exercises available · {used} tried
        </p>
      </div>
    </div>
  );
};
