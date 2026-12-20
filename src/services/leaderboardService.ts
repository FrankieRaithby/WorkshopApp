import {
    LeaderboardEntry,
    LeaderboardPeriod,
} from "../types/leaderboard";

const mockStaff = [
  {
    id: "1",
    username: "Moderator A",
    weekly: 82,
    monthly: 312,
    lifetime: 1824,
  },
  {
    id: "2",
    username: "Moderator B",
    weekly: 76,
    monthly: 280,
    lifetime: 1542,
  },
  {
    id: "3",
    username: "Moderator C",
    weekly: 64,
    monthly: 246,
    lifetime: 1320,
  },
  {
    id: "4",
    username: "Moderator D",
    weekly: 58,
    monthly: 210,
    lifetime: 1120,
  },
];

export async function getLeaderboard(
  period: LeaderboardPeriod
): Promise<LeaderboardEntry[]> {
  return mockStaff
    .map((staff) => ({
      id: staff.id,
      username: staff.username,
      tickets: staff[period],
    }))
    .sort((a, b) => b.tickets - a.tickets);
}