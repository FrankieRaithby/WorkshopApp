import { API_URL } from "../constants/api";

import {
  LeaderboardEntry,
  LeaderboardPeriod,
} from "../types/leaderboard";

import {
  AuthError,
  getStoredToken,
} from "./authService";

export async function getLeaderboard(
  period: LeaderboardPeriod,
  ignoreAdmins = false,
): Promise<LeaderboardEntry[]> {

  const token = await getStoredToken();

  if (!token) {
    throw new AuthError(
      "Authentication required.",
      401,
    );
  }

  const url =
    `${API_URL}/leaderboard` +
    `?period=${encodeURIComponent(period)}` +
    `&ignoreadmins=${ignoreAdmins}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new AuthError(
      typeof data?.detail === "string"
        ? data.detail
        : "Unable to load leaderboard.",
      response.status,
    );
  }

  if (!Array.isArray(data)) {
    throw new Error("Invalid leaderboard response.");
  }

  return data.map((entry) => ({
    ...entry,
    username: entry.username ?? "Unknown staff",
    displayName:
      entry.displayName ??
      entry.username ??
      "Unknown staff",
  }));
}