import {
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type KeyboardEvent,
} from "react";

import type { MuscleMode, MuscleSvg } from "./muscle-map.types";

export interface MuscleOption {
  id: string;
  slug: string;
  name: string;
  imageUrl: string | null;
  parentId: string | null;
  parentSlug: string | null;
  groupSlug: string;
  level: "GROUP" | "ANATOMICAL";
}

export interface MuscleGroup extends MuscleOption {
  children: MuscleOption[];
}

interface MuscleMapFigureProps {
  component: MuscleSvg;
  mode: MuscleMode;
  muscles: readonly MuscleOption[];
  selectedMuscles: readonly string[];
  onChange: (muscles: string[]) => void;
}

const SVG_ALIASES: Record<string, string> = {
  abs: "abdominals",
  quads: "quadriceps",
  lowerback: "lower-back",
  "front-shoulders": "shoulders",
  "rear-shoulders": "shoulders",
  "traps-middle": "middle-trapezius",
  "upper-trapzeius": "upper-trapezius",
  "later-head-triceps": "lateral-head-triceps",
  "outer-quadricep": "vastus-lateralis",
  "inner-quadricep": "vastus-medialis",
  "inner-thigh": "adductors",
  tibialis: "tibialis-anterior",
};

const normalizeId = (id: string): string =>
  Object.prototype.hasOwnProperty.call(SVG_ALIASES, id) ? SVG_ALIASES[id] : id;

const getMuscleId = (target: EventTarget | null): string | null => {
  if (!(target instanceof Element)) return null;

  return target.closest("[data-muscle]")?.getAttribute("data-muscle") ?? null;
};

const resolveGroup = (
  id: string,
  catalog: ReadonlyMap<string, MuscleOption>,
): string => {
  const slug = normalizeId(id);

  return catalog.get(slug)?.parentSlug ?? slug;
};

export const MuscleMapFigure = ({
  component: SvgComponent,
  mode,
  muscles,
  selectedMuscles,
  onChange,
}: MuscleMapFigureProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const [hoveredMuscle, setHoveredMuscle] = useState<string | null>(null);

  // Pass the muscle options from GET /exercises/muscles?level=ALL.
  const catalog = useMemo(
    () => new Map(muscles.map((muscle) => [muscle.slug, muscle])),
    [muscles],
  );

  const selectedIds = useMemo(
    () => new Set(selectedMuscles.map(normalizeId)),
    [selectedMuscles],
  );

  const selectedGroups = useMemo(
    () => new Set(selectedMuscles.map((id) => resolveGroup(id, catalog))),
    [selectedMuscles, catalog],
  );

  useLayoutEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const groups = container.querySelectorAll<SVGGElement>("g[id]");

    groups.forEach((group) => {
      const slug = normalizeId(group.id);
      const muscle = catalog.get(slug);

      if (!muscle) {
        if (group.hasAttribute("data-muscle")) {
          group.removeAttribute("data-muscle");
          group.removeAttribute("role");
          group.removeAttribute("tabindex");
          group.removeAttribute("aria-label");
          group.removeAttribute("aria-pressed");
          group.classList.remove("muscle-selected");
        }

        return;
      }

      const groupSlug = resolveGroup(slug, catalog);
      const activeSlug = mode === "basic" ? groupSlug : slug;

      const isSelected =
        mode === "basic"
          ? selectedGroups.has(groupSlug)
          : selectedIds.has(slug) || selectedIds.has(groupSlug);

      const label = catalog.get(activeSlug)?.name ?? muscle.name;

      group.setAttribute("data-muscle", activeSlug);
      group.setAttribute("role", "button");
      group.setAttribute("tabindex", "0");
      group.setAttribute("aria-label", label);
      group.setAttribute("aria-pressed", String(isSelected));

      group.classList.toggle("muscle-selected", isSelected);
    });
  }, [SvgComponent, mode, catalog, selectedIds, selectedGroups]);

  const toggleMuscle = (slug: string) => {
    const selected = [...selectedIds];

    if (mode === "basic") {
      const group = resolveGroup(slug, catalog);

      const next = selectedGroups.has(group)
        ? selected.filter((id) => resolveGroup(id, catalog) !== group)
        : [...selected, group];

      onChange(next);
      return;
    }

    const parent = catalog.get(slug)?.parentSlug;

    if (selectedIds.has(slug)) {
      onChange(selected.filter((id) => id !== slug));
      return;
    }

    // Refine a broad group selection to a specific muscle.
    onChange([...selected.filter((id) => id !== parent), slug]);
  };

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    const muscle = getMuscleId(event.target);

    if (muscle) toggleMuscle(muscle);
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    setHoveredMuscle(getMuscleId(event.target));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;

    const muscle = getMuscleId(event.target);

    if (!muscle) return;

    event.preventDefault();
    toggleMuscle(muscle);
  };

  const hoveredLabel = hoveredMuscle ? catalog.get(hoveredMuscle)?.name : null;

  return (
    <div className="relative flex min-h-[360px] justify-center rounded-xl bg-slate-100 p-5">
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

      {hoveredLabel && (
        <div
          role="tooltip"
          className="
            pointer-events-none absolute bottom-3 left-1/2 z-10
            -translate-x-1/2 whitespace-nowrap rounded-lg
            bg-slate-900 px-3 py-2 text-xs font-medium
            text-white shadow-lg
          "
        >
          {hoveredLabel}
        </div>
      )}
    </div>
  );
};
