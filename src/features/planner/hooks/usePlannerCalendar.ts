import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import dayjs from "dayjs";
import isoWeek from "dayjs/plugin/isoWeek";
import type { PlannerDay } from "../types/planner.types";
import type { PlannerView, PlannerTab } from "../types/planner-advanced.types";

dayjs.extend(isoWeek);
const FORMAT = "YYYY-MM-DD";
const VIEWS: PlannerView[] = ["week", "month", "day", "agenda"];
const TABS: PlannerTab[] = [
  "calendar",
  "analytics",
  "programs",
  "recurring",
  "insights",
];

export function usePlannerCalendar(timezone?: string | null) {
  const [params, setParams] = useSearchParams();
  const today = timezone
    ? new Intl.DateTimeFormat("en-CA", {
        timeZone: timezone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      })
        .formatToParts(new Date())
        .reduce(
          (acc, part) => ({ ...acc, [part.type]: part.value }),
          {} as Record<string, string>,
        )
    : null;
  const todayKey = today
    ? `${today.year}-${today.month}-${today.day}`
    : dayjs().format(FORMAT);
  const raw = params.get("date") ?? "";
  const date =
    /^\d{4}-\d{2}-\d{2}$/.test(raw) &&
    dayjs(raw).isValid() &&
    dayjs(raw).format(FORMAT) === raw
      ? raw
      : todayKey;
  const rawView = params.get("view") as PlannerView;
  const view = VIEWS.includes(rawView) ? rawView : "week";
  const rawTab = params.get("tab") as PlannerTab;
  const tab = TABS.includes(rawTab) ? rawTab : "calendar";
  const range = useMemo(() => {
    const anchor = dayjs(date);
    const start =
      view === "month"
        ? anchor.startOf("month").startOf("isoWeek")
        : view === "day"
          ? anchor
          : anchor.startOf("isoWeek");
    const count = view === "month" ? 42 : view === "day" ? 1 : 7;
    const days: PlannerDay[] = Array.from({ length: count }, (_, i) => {
      const d = start.add(i, "day");
      return {
        date: d.format(FORMAT),
        label: d.format("ddd"),
        dayNumber: d.date(),
        isToday: d.format(FORMAT) === todayKey,
      };
    });
    return {
      days,
      dateRange: {
        from: start.format(FORMAT),
        to: start.add(count, "day").format(FORMAT),
      },
    };
  }, [date, view, todayKey]);
  const update = (values: Record<string, string | null>) =>
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        Object.entries(values).forEach(([key, value]) =>
          value ? next.set(key, value) : next.delete(key),
        );
        return next;
      },
      { replace: true },
    );
  const navigate = (direction: number) =>
    update({
      date: dayjs(date)
        .add(
          direction,
          view === "month" ? "month" : view === "day" ? "day" : "week",
        )
        .format(FORMAT),
    });
  return {
    ...range,
    date,
    today: todayKey,
    view,
    tab,
    setView: (value: PlannerView) => update({ view: value }),
    setTab: (value: PlannerTab) => update({ tab: value }),
    setDate: (value: string) => update({ date: value }),
    previous: () => navigate(-1),
    next: () => navigate(1),
    goToToday: () => update({ date: todayKey }),
    label:
      view === "month"
        ? dayjs(date).format("MMMM YYYY")
        : view === "day"
          ? dayjs(date).format("MMM D, YYYY")
          : `${dayjs(range.dateRange.from).format("MMM D")} – ${dayjs(range.dateRange.to).subtract(1, "day").format("MMM D, YYYY")}`,
  };
}
