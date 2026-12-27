import {
  AppNotification,
  NotificationData,
} from "../types/notification";

import { authenticatedRequest } from "./apiService";

type ApiNotification = {
  id: string;

  type:
    | "ticket_reply"
    | "payment"
    | "administrator"
    | "leaderboard";

  title: string;
  body: string;
  createdAt: string;
  read: boolean;
  data?: NotificationData | null;
};

const notificationTypes: Record<
  ApiNotification["type"],
  AppNotification["type"]
> = {
  ticket_reply: "ticket",
  payment: "payment",
  administrator: "assistance",
  leaderboard: "leaderboard",
};

function getTicketUrl(
  data?: NotificationData | null
): string | undefined {

  if (
    !data?.guildId ||
    !data.channelId ||
    !data.messageId
  ) {
    return undefined;
  }

  const validId = /^[0-9]{17,20}$/;

  if (
    !validId.test(data.guildId) ||
    !validId.test(data.channelId) ||
    !validId.test(data.messageId)
  ) {
    return undefined;
  }

  return (
    `https://discord.com/channels/` +
    `${data.guildId}/` +
    `${data.channelId}/` +
    `${data.messageId}`
  );
}

export async function getNotifications():
  Promise<AppNotification[]> {

  const data =
    await authenticatedRequest<ApiNotification[]>(
      "/notifications"
    );

  if (!Array.isArray(data)) {
    throw new Error("Invalid notification response.");
  }

  return data.map((notification) => ({
    id: notification.id,

    type: notificationTypes[notification.type],

    title: notification.title,

    message: notification.body,

    createdAt: notification.createdAt,

    read: notification.read,

    data: notification.data,

    targetId: notification.data?.channelId,

    targetUrl:
      notification.type === "ticket_reply"
        ? getTicketUrl(notification.data)
        : undefined,
  }));
}

export async function markNotificationAsRead(
  id: string,
): Promise<void> {

  await authenticatedRequest(
    `/notifications/${encodeURIComponent(id)}/read`,
    {
      method: "POST",
    },
  );
}

export async function markAllNotificationsAsRead():
  Promise<void> {

  await authenticatedRequest(
    "/notifications/read-all",
    {
      method: "POST",
    },
  );
}