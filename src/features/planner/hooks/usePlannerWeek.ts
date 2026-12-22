import { useMemo, useState } from "react";

import dayjs from "dayjs";
import isoWeek from "dayjs/plugin/isoWeek";

import type { PlannerDay } from "../types/planner.types";

dayjs.extend(isoWeek);

const DATE_FORMAT = "YYYY-MM-DD";

export const usePlannerWeek = () => {
  const [weekStart, setWeekStart] = useState(() => dayjs().startOf("isoWeek"));

  const weekEnd = weekStart.add(6, "day");

  const today = dayjs().format(DATE_FORMAT);

  const days = useMemo<PlannerDay[]>(
    () =>
      Array.from({ length: 7 }, (_, index) => {
        const date = weekStart.add(index, "day");
        const formattedDate = date.format(DATE_FORMAT);

        return {
          date: formattedDate,
          label: date.format("ddd"),
          dayNumber: date.date(),
          isToday: formattedDate === today,
        };
      }),
    [weekStart, today],
  );

  const dateRange = useMemo(
    () => ({
      from: weekStart.format(DATE_FORMAT),
      to: weekStart.add(7, "day").format(DATE_FORMAT),
    }),
    [weekStart],
  );

  const previousWeek = () => {
    setWeekStart((current) => current.subtract(1, "week"));
  };

  const nextWeek = () => {
    setWeekStart((current) => current.add(1, "week"));
  };

  const goToToday = () => {
    setWeekStart(dayjs().startOf("isoWeek"));
  };

  const isCurrentWeek =
    weekStart.format(DATE_FORMAT) ===
    dayjs().startOf("isoWeek").format(DATE_FORMAT);

  const weekLabel =
    weekStart.year() !== weekEnd.year()
      ? `${weekStart.format("MMM D, YYYY")} – ${weekEnd.format("MMM D, YYYY")}`
      : `${weekStart.format("MMM D")} – ${weekEnd.format("MMM D, YYYY")}`;

  return {
    days,
    dateRange,
    weekLabel,
    isCurrentWeek,
    previousWeek,
    nextWeek,
    goToToday,
  };
};
