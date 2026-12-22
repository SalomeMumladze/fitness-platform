import { useEffect, useRef, type ReactNode } from "react";
import { App } from "antd";
import { io } from "socket.io-client";

import { useAppDispatch, useAppSelector } from "@/app/hooks";

import { notificationsApi } from "../api/notificationsApi";

interface NotificationProviderProps {
  children: ReactNode;
}

interface NotificationCreatedEvent {
  id: string;
}

const MAX_TRACKED_NOTIFICATIONS = 500;

const SOCKET_EVENTS = {
  CONNECT: "connect",
  CREATED: "notification:created",
  UPDATED: "notification:updated",
  DELETED: "notification:deleted",
} as const;

/**
 * Resolves the Socket.IO server URL.
 * Falls back to the API origin when no socket URL is configured.
 */
const getSocketUrl = (): string => {
  const origin =
    import.meta.env.VITE_SOCKET_URL ||
    new URL(import.meta.env.VITE_API_URL, window.location.origin).origin;

  return `${origin.replace(/\/$/, "")}/notifications`;
};

/**
 * Tracks processed notification IDs to prevent duplicate toasts.
 * Limits the collection size to avoid unnecessary memory growth.
 */
const trackNotification = (seen: Set<string>, id: string): boolean => {
  if (seen.has(id)) {
    return false;
  }

  seen.add(id);

  if (seen.size > MAX_TRACKED_NOTIFICATIONS) {
    const oldestId = seen.values().next().value;

    if (oldestId !== undefined) {
      seen.delete(oldestId);
    }
  }

  return true;
};

/**
 * Manages the global real-time notification connection.
 *
 * Responsibilities:
 * - Establish an authenticated Socket.IO connection.
 * - Synchronize the RTK Query notification cache.
 * - Display localized notification toasts.
 * - Prevent duplicate notification toasts.
 * - Clean up the connection when the session changes.
 */
export function NotificationProvider({ children }: NotificationProviderProps) {
  const dispatch = useAppDispatch();
  const { notification } = App.useApp();

  const accessToken = useAppSelector((state) => state.auth.accessToken);

  const language = useAppSelector((state) => state.language.language);

  /**
   * Keep the latest language available to socket event handlers
   * without reconnecting whenever the language changes.
   */
  const languageRef = useRef(language);

  useEffect(() => {
    languageRef.current = language;
  }, [language]);

  useEffect(() => {
    // Do not establish a connection for unauthenticated users.
    if (!accessToken) {
      return;
    }

    let isActive = true;

    const seenNotifications = new Set<string>();

    // Establish an authenticated connection to the notifications namespace.
    const socket = io(getSocketUrl(), {
      transports: ["websocket"],
      auth: {
        token: accessToken,
      },
    });

    /**
     * Invalidate notification queries so active subscribers
     * receive the latest list and unread count.
     */
    const syncNotifications = () => {
      dispatch(notificationsApi.util.invalidateTags(["Notifications"]));
    };

    /**
     * Fetch the newly created notification and display a toast.
     * The socket event contains only the notification ID,
     * while REST remains the source of notification data.
     */
    const handleNotificationCreated = async ({
      id,
    }: NotificationCreatedEvent) => {
      syncNotifications();

      // Prevent duplicate toasts for repeated socket events.
      const isNewNotification = trackNotification(seenNotifications, id);

      if (!isNewNotification) {
        return;
      }

      // Fetch the latest notification without creating a subscription.
      const request = dispatch(
        notificationsApi.endpoints.getNotification.initiate(id, {
          subscribe: false,
          forceRefetch: true,
        }),
      );

      try {
        const item = await request.unwrap();

        // Ignore completed requests after cleanup or logout.
        if (!isActive || item.readAt) {
          return;
        }

        // Resolve the notification content in the current language.
        const translation = item.translations?.find(
          (entry) => entry.language === languageRef.current,
        );

        notification.info({
          key: id,
          title: translation?.title ?? item.title,
          description: translation?.message ?? item.message,
          placement: "topRight",
        });
      } catch {
        // Allow a repeated event to retry the failed request.
        seenNotifications.delete(id);

        // REST cache synchronization remains available.
      } finally {
        request.unsubscribe();
      }
    };

    // Synchronize missed notifications after connecting or reconnecting.
    socket.on(SOCKET_EVENTS.CONNECT, syncNotifications);

    // Handle newly created notifications.
    socket.on(SOCKET_EVENTS.CREATED, handleNotificationCreated);

    // Refresh the cache when existing notifications change.
    socket.on(SOCKET_EVENTS.UPDATED, syncNotifications);

    socket.on(SOCKET_EVENTS.DELETED, syncNotifications);

    /**
     * Remove event listeners and disconnect when the provider
     * unmounts or the authentication token changes.
     */
    return () => {
      isActive = false;

      socket.off(SOCKET_EVENTS.CONNECT, syncNotifications);

      socket.off(SOCKET_EVENTS.CREATED, handleNotificationCreated);

      socket.off(SOCKET_EVENTS.UPDATED, syncNotifications);

      socket.off(SOCKET_EVENTS.DELETED, syncNotifications);

      socket.disconnect();

      seenNotifications.clear();
    };
  }, [accessToken, dispatch, notification]);

  return <>{children}</>;
}
