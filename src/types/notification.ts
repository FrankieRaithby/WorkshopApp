export type NotificationType =
  | "ticket"
  | "payment"
  | "assistance"
  | "leaderboard";

export type NotificationFilter =
  | "all"
  | "unread";

export type NotificationData = {
  guildId?: string;
  channelId?: string;
  messageId?: string;
  category?: string;
  url?: string;
};

export type AppNotification = {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  targetId?: string;
  targetUrl?: string;
  data?: NotificationData | null;
};