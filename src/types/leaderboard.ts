export type LeaderboardPeriod =
  | "weekly"
  | "monthly"
  | "lifetime";

export interface LeaderboardEntry {
  id: string;
  rank: number;
  username: string;
  displayName: string;
  avatarUrl: string | null;
  roleName: string | null;
  roleColor: string | null;
  tickets: number;
  messages: number;
}