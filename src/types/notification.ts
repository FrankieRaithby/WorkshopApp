export type NotificationType =
  | "ticket"
  | "payment"
  | "assistance"
  | "leaderboard";

export type NotificationFilter =
  | "all"
  | "unread";

export type AppNotification = {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  targetId?: string;
};