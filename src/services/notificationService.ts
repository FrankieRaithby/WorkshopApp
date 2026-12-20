import { AppNotification } from "../types/notification";

const now = Date.now();

let mockNotifications: AppNotification[] = [
  {
    id: "1",
    type: "ticket",
    title: "New ticket reply",
    message:
      "A player has responded to your claimed ticket.",
    createdAt: new Date(now - 120000).toISOString(),
    read: false,
    targetId: "ticket-123",
  },
  {
    id: "2",
    type: "payment",
    title: "Payment processed",
    message:
      "Your payment of 32,000 coins has been processed.",
    createdAt: new Date(now - 3600000).toISOString(),
    read: false,
  },
  {
    id: "3",
    type: "assistance",
    title: "Administrator response",
    message:
      "An administrator has responded to your request.",
    createdAt: new Date(now - 10800000).toISOString(),
    read: true,
  },
  {
    id: "4",
    type: "leaderboard",
    title: "Weekly leaderboard",
    message:
      "Your weekly moderation statistics are available.",
    createdAt: new Date(now - 86400000).toISOString(),
    read: true,
  },
];

export async function getNotifications():
  Promise<AppNotification[]> {
  return mockNotifications.map((item) => ({ ...item }));
}

export async function markNotificationAsRead(
  id: string
): Promise<void> {
  mockNotifications = mockNotifications.map(
    (notification) =>
      notification.id === id
        ? { ...notification, read: true }
        : notification
  );
}

export async function markAllNotificationsAsRead():
  Promise<void> {
  mockNotifications = mockNotifications.map(
    (notification) => ({
      ...notification,
      read: true,
    })
  );
}