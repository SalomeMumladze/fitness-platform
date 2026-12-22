import { Button, Dropdown, Typography, theme, type MenuProps } from "antd";

import {
  Ellipsis,
  Check,
  Mail,
  Archive,
  ArchiveRestore,
  Trash2,
  ChevronRight,
} from "lucide-react";

import dayjs from "dayjs";

import { NOTIFICATION_CONFIG } from "../constants/notification.constants";

import type { NotificationItem as Notification } from "../types/notification.types";

export type NotificationAction =
  | "read"
  | "unread"
  | "archive"
  | "restore"
  | "delete";

interface NotificationItemProps {
  item: Notification;
  language: "KA" | "EN";
  onOpen: (item: Notification) => void;
  onAction: (id: string, action: NotificationAction) => void;
}

export const NotificationItem = ({
  item,
  language,
  onOpen,
  onAction,
}: NotificationItemProps) => {
  const { token } = theme.useToken();

  const isUnread = !item.readAt;
  const isArchived = Boolean(item.archivedAt);

  const tr = (en: string, ka: string) => (language === "KA" ? ka : en);

  const config =
    NOTIFICATION_CONFIG[item.category] ?? NOTIFICATION_CONFIG.GENERAL;

  const Icon = config.icon;

  const menuItems: MenuProps["items"] = [
    {
      key: isUnread ? "read" : "unread",
      icon: isUnread ? <Check size={16} /> : <Mail size={16} />,
      label: isUnread
        ? tr("Mark as read", "წაკითხულად მონიშვნა")
        : tr("Mark as unread", "წაუკითხავად მონიშვნა"),
    },
    {
      key: isArchived ? "restore" : "archive",
      icon: isArchived ? <ArchiveRestore size={16} /> : <Archive size={16} />,
      label: isArchived
        ? tr("Restore", "აღდგენა")
        : tr("Archive", "არქივში გადატანა"),
    },
    {
      type: "divider",
    },
    {
      key: "delete",
      icon: <Trash2 size={16} />,
      label: tr("Delete", "წაშლა"),
      danger: true,
    },
  ];

  return (
    <article
      className="flex items-start gap-2 rounded-xl p-3 transition-colors"
      style={{
        backgroundColor: isUnread
          ? token.colorPrimaryBg
          : token.colorFillQuaternary,
        border: `1px solid ${
          isUnread ? token.colorPrimaryBorder : token.colorBorderSecondary
        }`,
      }}
    >
      <button
        type="button"
        onClick={() => onOpen(item)}
        className="flex min-w-0 flex-1 cursor-pointer items-start gap-3 border-0 bg-transparent p-0 text-left"
        style={{
          color: token.colorText,
        }}
      >
        <div
          className="flex size-10 shrink-0 items-center justify-center rounded-xl"
          style={{
            color: config.color,
            backgroundColor: `${config.color}18`,
          }}
        >
          <Icon size={20} strokeWidth={1.8} />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex items-center gap-2">
            <Typography.Text strong={isUnread} className="break-words">
              {item.title}
            </Typography.Text>

            {isUnread && (
              <span
                className="size-2 shrink-0 rounded-full"
                style={{
                  backgroundColor: token.colorPrimary,
                }}
                aria-label={tr("Unread", "წაუკითხავი")}
              />
            )}
          </div>

          <Typography.Text
            type="secondary"
            className="break-words !text-[13px]"
          >
            {item.message}
          </Typography.Text>

          <div className="mt-1 flex flex-wrap items-center gap-2">
            <Typography.Text
              className="!text-xs"
              style={{
                color: config.color,
              }}
            >
              {language === "KA" ? config.labelKa : config.label}
            </Typography.Text>

            <span
              className="size-1 rounded-full"
              style={{
                backgroundColor: token.colorTextQuaternary,
              }}
            />

            <Typography.Text type="secondary" className="!text-xs">
              {dayjs(item.createdAt).format("DD MMM, HH:mm")}
            </Typography.Text>
          </div>

          {item.actionType === "OPEN_PLANNER" && (
            <div
              className="mt-1 flex items-center gap-1 text-xs"
              style={{
                color: token.colorPrimary,
              }}
            >
              {tr("Open planner", "გეგმის გახსნა")}

              <ChevronRight size={13} />
            </div>
          )}
        </div>
      </button>

      <Dropdown
        trigger={["click"]}
        placement="bottomRight"
        menu={{
          items: menuItems,
          onClick: ({ key }) => {
            onAction(item.id, key as NotificationAction);
          },
        }}
      >
        <Button
          type="text"
          size="small"
          shape="circle"
          icon={<Ellipsis size={18} />}
          aria-label={tr("Notification actions", "შეტყობინების მოქმედებები")}
        />
      </Dropdown>
    </article>
  );
};
