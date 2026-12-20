export type NotificationPreferences = {
  ticketReplies: boolean;
  paymentUpdates: boolean;
  administratorResponses: boolean;
  leaderboardUpdates: boolean;
};

export type StaffProfile = {
  id: string;
  username: string;
  role: string;
  avatarUrl?: string;
};