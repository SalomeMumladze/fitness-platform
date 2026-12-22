import { useState } from "react";

import {
  Alert,
  App,
  Button,
  Empty,
  Pagination,
  Segmented,
  Select,
  Skeleton,
  Typography,
  theme,
} from "antd";

import { Bell, CheckCheck, RefreshCw } from "lucide-react";

import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";

import { useAppSelector } from "@/app/hooks";

import {
  useGetNotificationsQuery,
  useChangeNotificationMutation,
  useReadAllNotificationsMutation,
} from "../api/notificationsApi";

import {
  NOTIFICATION_CONFIG,
  NOTIFICATION_PREVIEW_LIMIT,
  NOTIFICATION_PAGE_SIZE,
} from "../constants/notification.constants";

import {
  categories,
  type Category,
  type Filter,
  type NotificationItem as Notification,
} from "../types/notification.types";

import { NotificationItem, type NotificationAction } from "./NotificationItem";

interface NotificationListProps {
  compact?: boolean;
  onNavigate?: () => void;
}

export const NotificationList = ({
  compact = false,
  onNavigate,
}: NotificationListProps) => {
  const { token } = theme.useToken();

  const navigate = useNavigate();
  const { message, modal } = App.useApp();

  const language = useAppSelector((state) => state.language.language);

  const tr = (en: string, ka: string) => (language === "KA" ? ka : en);

  const [filter, setFilter] = useState<Filter>("all");

  const [category, setCategory] = useState<Category>();

  const [page, setPage] = useState(1);

  const limit = compact ? NOTIFICATION_PREVIEW_LIMIT : NOTIFICATION_PAGE_SIZE;

  const {
    currentData: data,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetNotificationsQuery(
    {
      page,
      limit,
      filter,
      category,
      language,
    },
    {
      refetchOnFocus: true,
      refetchOnReconnect: true,
      refetchOnMountOrArgChange: true,
    },
  );

  const [changeNotification] = useChangeNotificationMutation();

  const [readAllNotifications, { isLoading: isMarkingAll }] =
    useReadAllNotificationsMutation();

  const items = data?.items ?? [];

  const unreadCount = data?.unreadCount ?? 0;

  const handleFilterChange = (value: Filter) => {
    setFilter(value);
    setPage(1);
  };

  const handleCategoryChange = (value: Category | undefined) => {
    setCategory(value);
    setPage(1);
  };

  const handleAction = async (id: string, action: NotificationAction) => {
    try {
      await changeNotification({
        id,
        action,
      }).unwrap();
    } catch {
      message.error(
        tr("Could not update notification", "შეტყობინება ვერ განახლდა"),
      );
    }
  };

  const handleItemAction = (id: string, action: NotificationAction) => {
    if (action === "delete") {
      modal.confirm({
        title: tr("Delete notification?", "წავშალოთ შეტყობინება?"),
        content: tr(
          "This action cannot be undone.",
          "ამ მოქმედების გაუქმება შეუძლებელია.",
        ),
        okText: tr("Delete", "წაშლა"),
        cancelText: tr("Cancel", "გაუქმება"),
        okButtonProps: {
          danger: true,
        },
        onOk: async () => {
          try {
            await changeNotification({
              id,
              action: "delete",
            }).unwrap();
          } catch (error) {
            message.error(
              tr("Could not delete notification", "შეტყობინება ვერ წაიშალა"),
            );

            throw error;
          }
        },
      });

      return;
    }

    void handleAction(id, action);
  };

  const handleReadAll = async () => {
    try {
      await readAllNotifications().unwrap();

      message.success(
        tr(
          "All notifications marked as read",
          "ყველა შეტყობინება წაკითხულად მოინიშნა",
        ),
      );
    } catch {
      message.error(
        tr("Could not update notifications", "შეტყობინებები ვერ განახლდა"),
      );
    }
  };

  const handleOpen = async (item: Notification) => {
    if (!item.readAt) {
      await handleAction(item.id, "read");
    }

    switch (item.actionType) {
      case "OPEN_PLANNER":
        onNavigate?.();
        navigate("/planner");
        break;

      default:
        break;
    }
  };

  const today = dayjs().startOf("day");

  const yesterday = today.subtract(1, "day");

  const groups = [
    {
      key: "today",
      label: tr("Today", "დღეს"),
      items: items.filter((item) => dayjs(item.createdAt).isSame(today, "day")),
    },
    {
      key: "yesterday",
      label: tr("Yesterday", "გუშინ"),
      items: items.filter((item) =>
        dayjs(item.createdAt).isSame(yesterday, "day"),
      ),
    },
    {
      key: "earlier",
      label: tr("Earlier", "ადრე"),
      items: items.filter(
        (item) =>
          !dayjs(item.createdAt).isSame(today, "day") &&
          !dayjs(item.createdAt).isSame(yesterday, "day"),
      ),
    },
  ];

  const filterOptions = [
    {
      label: tr("All", "ყველა"),
      value: "all",
    },
    {
      label: tr("Unread", "წაუკითხავი"),
      value: "unread",
    },
    ...(!compact
      ? [
          {
            label: tr("Archived", "არქივი"),
            value: "archived",
          },
        ]
      : []),
  ];

  return (
    <div className="flex min-w-0 flex-col gap-3">
      {/* Filters */}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <Segmented
          size={compact ? "small" : "middle"}
          value={filter}
          options={filterOptions}
          onChange={(value) => handleFilterChange(value as Filter)}
        />

        <Button
          type="text"
          size="small"
          icon={<CheckCheck size={16} />}
          loading={isMarkingAll}
          disabled={unreadCount === 0}
          onClick={() => void handleReadAll()}
          style={{
            color: unreadCount > 0 ? token.colorPrimary : undefined,
          }}
        >
          {tr("Read all", "ყველას წაკითხვა")}
        </Button>
      </div>

      {/* Category filter */}

      {!compact && (
        <Select
          allowClear
          value={category}
          placeholder={tr("All categories", "ყველა კატეგორია")}
          onChange={handleCategoryChange}
          options={categories.map((value) => ({
            value,
            label:
              language === "KA"
                ? NOTIFICATION_CONFIG[value].labelKa
                : NOTIFICATION_CONFIG[value].label,
          }))}
        />
      )}

      {/* Notification content */}

      <div
        className="flex flex-col gap-4"
        style={{
          maxHeight: compact ? "min(420px, 45dvh)" : undefined,
          overflowY: compact ? "auto" : undefined,
          paddingRight: compact ? 4 : 0,
          scrollbarWidth: "thin",
        }}
        aria-busy={isFetching}
      >
        {isLoading || (!data && isFetching) ? (
          <div className="flex flex-col gap-3">
            {Array.from({
              length: compact ? 3 : 5,
            }).map((_, index) => (
              <Skeleton
                key={index}
                active
                avatar={{
                  shape: "square",
                  size: 40,
                }}
                paragraph={{
                  rows: 2,
                }}
              />
            ))}
          </div>
        ) : isError ? (
          <Alert
            type="error"
            showIcon
            title={tr(
              "Could not load notifications",
              "შეტყობინებები ვერ ჩაიტვირთა",
            )}
            action={
              <Button
                type="text"
                size="small"
                icon={<RefreshCw size={15} />}
                onClick={() => void refetch()}
                aria-label={tr("Retry", "ხელახლა ცდა")}
              />
            }
          />
        ) : items.length === 0 ? (
          <Empty
            image={
              <div
                className="mx-auto flex size-16 items-center justify-center rounded-full"
                style={{
                  backgroundColor: token.colorFillSecondary,
                  color: token.colorTextTertiary,
                }}
              >
                <Bell size={28} strokeWidth={1.5} />
              </div>
            }
            description={
              <div className="flex flex-col gap-1">
                <Typography.Text strong>
                  {filter === "unread"
                    ? tr("You're all caught up!", "ყველაფერი წაკითხულია!")
                    : tr("No notifications", "შეტყობინებები არ არის")}
                </Typography.Text>

                <Typography.Text type="secondary" className="!text-xs">
                  {tr(
                    "New notifications will appear here.",
                    "ახალი შეტყობინებები აქ გამოჩნდება.",
                  )}
                </Typography.Text>
              </div>
            }
          />
        ) : (
          groups.map(
            (group) =>
              group.items.length > 0 && (
                <section key={group.key} className="flex flex-col gap-2">
                  <Typography.Text
                    type="secondary"
                    className="px-1 !text-xs font-medium uppercase tracking-wide"
                  >
                    {group.label}
                  </Typography.Text>

                  {group.items.map((item) => (
                    <NotificationItem
                      key={item.id}
                      item={item}
                      language={language}
                      onOpen={(notification) => void handleOpen(notification)}
                      onAction={handleItemAction}
                    />
                  ))}
                </section>
              ),
          )
        )}
      </div>

      {/* Full page pagination */}

      {!compact && (data?.total ?? 0) > limit && (
        <div className="flex justify-center pt-2">
          <Pagination
            current={page}
            pageSize={limit}
            total={data?.total ?? 0}
            showSizeChanger={false}
            onChange={setPage}
          />
        </div>
      )}
    </div>
  );
};
