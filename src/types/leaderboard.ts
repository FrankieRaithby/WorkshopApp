export type LeaderboardPeriod =
  | "weekly"
  | "monthly"
  | "lifetime";

export type LeaderboardEntry = {
  id: string;
  username: string;
  avatarUrl?: string;
  tickets: number;
};