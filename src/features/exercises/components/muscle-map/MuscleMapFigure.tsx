import {
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type KeyboardEvent,
} from "react";

import { MUSCLE_LABELS, MUSCLE_ID_ALIASES } from "./muscle-map.constants";

import type { MuscleId, MuscleMapFigureProps } from "./muscle-map.types";

const resolveMuscleId = (id: string): MuscleId | null => {
  const normalizedId = MUSCLE_ID_ALIASES[id] ?? id;

  return Object.prototype.hasOwnProperty.call(MUSCLE_LABELS, normalizedId)
    ? (normalizedId as MuscleId)
    : null;
};

const getMuscleId = (target: EventTarget | null): MuscleId | null => {
  if (!(target instanceof Element)) {
    return null;
  }

  const group = target.closest("[data-muscle]");
  const id = group?.getAttribute("data-muscle");

  return id ? resolveMuscleId(id) : null;
};

export const MuscleMapFigure = ({
  component: SvgComponent,
  selectedMuscles,
  onSelect,
}: MuscleMapFigureProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const [hoveredMuscle, setHoveredMuscle] = useState<MuscleId | null>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const groups = container.querySelectorAll<SVGGElement>("g[id]");

    groups.forEach((group) => {
      const muscle = resolveMuscleId(group.id);

      if (!muscle) return;

      group.setAttribute("data-muscle", muscle);
      group.setAttribute("role", "button");
      group.setAttribute("tabindex", "0");

      group.setAttribute("aria-label", MUSCLE_LABELS[muscle]);
    });
  }, [SvgComponent]);

  useLayoutEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const groups = container.querySelectorAll<SVGGElement>("[data-muscle]");

    groups.forEach((group) => {
      const muscle = resolveMuscleId(group.getAttribute("data-muscle") ?? "");

      const isSelected = muscle !== null && selectedMuscles.includes(muscle);

      group.classList.toggle("muscle-selected", isSelected);

      group.setAttribute("aria-pressed", String(isSelected));
    });
  }, [SvgComponent, selectedMuscles]);

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    const muscle = getMuscleId(event.target);

    if (muscle) {
      onSelect(muscle);
    }
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    setHoveredMuscle(getMuscleId(event.target));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    const muscle = getMuscleId(event.target);

    if (!muscle) return;

    event.preventDefault();
    onSelect(muscle);
  };

  return (
    <div className="relative flex min-h-[360px] justify-center rounded-xl bg-neutral-50 p-5 dark:bg-neutral-900">
      <div
        ref={containerRef}
        className="muscle-map w-full"
        onClick={handleClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredMuscle(null)}
        onKeyDown={handleKeyDown}
      >
        <SvgComponent
          className="muscle-map-svg"
          aria-label="Interactive muscle anatomy"
        />
      </div>

      {hoveredMuscle && (
        <div
          role="tooltip"
          className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg bg-neutral-900 px-3 py-2 text-xs font-medium text-white shadow-lg dark:bg-neutral-700"
        >
          {MUSCLE_LABELS[hoveredMuscle]}
        </div>
      )}
    </div>
  );
};
