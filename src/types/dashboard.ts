import { LeaderboardPeriod } from "./leaderboard";

export interface Workload {
  openTickets: number;
  claimedTickets: number;
  unclaimedTickets: number;
  unknownClaims: number;

  categories: {
    Reports: number;
    Support: number;
    Appeals: number;
    Inquiries: number;
  };

  recentlyActiveStaff: number;
  totalActiveStaff: number;
}

export interface PersonalActivity {
  period: LeaderboardPeriod;
  tickets: number | null;
  messages: number | null;
  rank: number | null;
  totalStaff: number;

  moderationLogs: number;

    logBreakdown: {
    game: number;
    discord: number;
    appeal: number;
    video: number;
    };
}

export interface DashboardData {
  workload: Workload;
  activity: PersonalActivity;
  payment: Payment | null;
}

export interface PaymentBreakdown {
  logs: number;
  coins: number;
}

export interface Payment {
  totalCoins: number;
  totalLogs: number;
  trackingSince: string;

  breakdown: {
    game: PaymentBreakdown;
    discord: PaymentBreakdown;
    appeal: PaymentBreakdown;
    video: PaymentBreakdown;
  };
}