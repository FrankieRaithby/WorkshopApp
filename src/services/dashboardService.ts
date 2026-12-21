import { API_URL } from "../constants/api";

import { DashboardData } from "../types/dashboard";
import { LeaderboardPeriod } from "../types/leaderboard";

import {
    AuthError,
    getStoredToken,
} from "./authService";

export async function getDashboard(
  period: LeaderboardPeriod = "weekly",
): Promise<DashboardData> {

  const token = await getStoredToken();

  if (!token) {
    throw new AuthError(
      "Authentication required.",
      401,
    );
  }

  const response = await fetch(
    `${API_URL}/dashboard?period=${encodeURIComponent(period)}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    },
  );

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new AuthError(
      typeof data?.detail === "string"
        ? data.detail
        : "Unable to load dashboard.",
      response.status,
    );
  }

  if (!data?.workload || !data?.activity) {
    throw new Error("Invalid dashboard response.");
  }

  return data;
}