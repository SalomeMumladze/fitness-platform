import { useEffect, useRef } from "react";
import { App } from "antd";

import {
  useGetPlannerRemindersQuery,
  useMarkPlannerReminderReadMutation,
  useMarkAllPlannerRemindersReadMutation,
} from "@/features/planner/api/plannerExtrasApi";

const POLLING_INTERVAL = 10_000;

export const useWorkoutReminders = () => {
  const { message, notification } = App.useApp();

  const initializedRef = useRef(false);
  const knownRemindersRef = useRef(new Set<string>());

  const { data, isLoading, isFetching, isError, refetch } =
    useGetPlannerRemindersQuery(undefined, {
      pollingInterval: POLLING_INTERVAL,
      refetchOnFocus: true,
      refetchOnReconnect: true,
      refetchOnMountOrArgChange: true,
    });

  const [markAsRead, { isLoading: isMarkingRead }] =
    useMarkPlannerReminderReadMutation();

  const [markAllAsRead, { isLoading: isMarkingAllRead }] =
    useMarkAllPlannerRemindersReadMutation();

  useEffect(() => {
    if (!data) return;

    const knownReminders = knownRemindersRef.current;

    if (!initializedRef.current) {
      data.items.forEach((item) => {
        knownReminders.add(`${item.id}:${item.sentAt}`);
      });

      initializedRef.current = true;
      return;
    }

    data.items.forEach((item) => {
      const key = `${item.id}:${item.sentAt}`;

      if (knownReminders.has(key)) return;

      knownReminders.add(key);

      if (item.readAt) return;

      notification.info({
        key,
        title: "Workout reminder",
        description:
          item.minutesBefore === 0
            ? `It's time for ${item.task.title}!`
            : `${item.task.title} — scheduled for ${item.task.scheduledTime}.`,
        placement: "topRight",
        duration: 8,
      });
    });
  }, [data, notification]);

  const handleMarkAsRead = async (id: string) => {
    try {
      await markAsRead(id).unwrap();
      void refetch();
    } catch {
      message.error("Could not update notification");
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await markAllAsRead().unwrap();
      void refetch();
    } catch {
      message.error("Could not update notifications");
    }
  };

  return {
    reminders: data?.items ?? [],
    unreadCount: data?.unreadCount ?? 0,

    isLoading,
    isFetching,
    isError,

    isUpdating: isMarkingRead || isMarkingAllRead,

    markAsRead: handleMarkAsRead,
    markAllAsRead: handleMarkAllAsRead,

    refetch,
  };
};
