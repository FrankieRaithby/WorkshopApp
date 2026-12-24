import { useCallback, useEffect, useState } from "react";

import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";

import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import Card from "../../components/Card";
import PeriodSelector from "../../components/PeriodSelector";
import Screen from "../../components/Screen";
import StatCard from "../../components/StatCard";

import { useAuth } from "../../contexts/AuthContext";

import {
  Colors,
  FontSize,
  Spacing,
  Typography,
} from "../../constants/theme";

import { getDashboard } from "../../services/dashboardService";
import {
  registerDevice,
} from "../../services/pushNotificationService";

import {
  getStoredToken,
} from "../../services/authService";
import { DashboardData } from "../../types/dashboard";
import { LeaderboardPeriod } from "../../types/leaderboard";

export default function Home() {

  const { user } = useAuth();

  useEffect(() => {
    if (!user?.id) return;

    async function setupPushNotifications() {
      try {
        const accessToken = await getStoredToken();

        if (!accessToken) return;

        await registerDevice(accessToken);

      } catch (error) {
        console.error(
          "Device registration failed:",
          error
        );
      }
    }

    setupPushNotifications();
  }, [user?.id]);

  const [period, setPeriod] =
    useState<LeaderboardPeriod>("weekly");

  const [dashboard, setDashboard] =
    useState<DashboardData | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [refreshKey, setRefreshKey] = useState(0);

  useFocusEffect(
    useCallback(() => {

      let cancelled = false;

      async function loadDashboard() {

        setLoading(true);
        setError(null);

        try {
          const data = await getDashboard(period);

          if (!cancelled) {
            setDashboard(data);
          }

        } catch (err) {
          console.error("Dashboard error:", err);

          if (!cancelled) {
            setError(
              err instanceof Error
                ? err.message
                : "Unable to load dashboard."
            );
          }
        

        } finally {
          if (!cancelled) {
            setLoading(false);
          }
        }
      }

      loadDashboard();

      return () => {
        cancelled = true;
      };

    }, [period, refreshKey])
  );

  return (
    <Screen>

      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={Typography.heading}>
            Dashboard
          </Text>

          <Text style={Typography.secondary}>
            Welcome back, {user?.displayName ?? "Staff"}
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => setRefreshKey((key) => key + 1)}
          disabled={loading}
          style={styles.refresh}
          accessibilityRole="button"
          accessibilityLabel="Refresh dashboard"
        >
          <Ionicons
            name="refresh-outline"
            size={24}
            color={Colors.text}
          />
        </TouchableOpacity>
      </View>

      {loading && !dashboard ? (
        <ActivityIndicator color={Colors.primary} />

      ) : error && !dashboard ? (

        <Card>
          <Text style={styles.error}>
            {error}
          </Text>

          <TouchableOpacity
            onPress={() => setRefreshKey((key) => key + 1)}
          >
            <Text style={styles.retry}>
              Try again
            </Text>
          </TouchableOpacity>
        </Card>

      ) : dashboard ? (

        <>

          {/* CURRENT WORKLOAD */}

          <Text style={styles.sectionTitle}>
            Current Workload
          </Text>

          <View style={styles.row}>
            <StatCard
              title="Open tickets"
              value={dashboard.workload.openTickets}
              icon="ticket-outline"
            />

            <StatCard
              title="Unclaimed tickets"
              value={dashboard.workload.unclaimedTickets}
              icon="time-outline"
              color={Colors.warning}
            />
          </View>

          {dashboard.workload.unknownClaims > 0 && (
            <Text style={Typography.secondary}>
              {dashboard.workload.unknownClaims} ticket
              claim statuses unverified.
            </Text>
          )}

          <Card>
            <CategoryRow
              name="Reports"
              icon="flag-outline"
              value={dashboard.workload.categories.Reports}
            />

            <View style={styles.divider} />

            <CategoryRow
              name="Support"
              icon="headset-outline"
              value={dashboard.workload.categories.Support}
            />

            <View style={styles.divider} />

            <CategoryRow
              name="Appeals"
              icon="shield-outline"
              value={dashboard.workload.categories.Appeals}
            />

            <View style={styles.divider} />

            <CategoryRow
              name="Inquiries"
              icon="help-circle-outline"
              value={dashboard.workload.categories.Inquiries}
            />

            <View style={styles.divider} />

            <CategoryRow
              name="Recently active staff"
              icon="people-outline"
              value={
                `${dashboard.workload.recentlyActiveStaff} / ` +
                `${dashboard.workload.totalActiveStaff}`
              }
            />

            <Text style={Typography.secondary}>
              Active within the last 15 minutes
            </Text>
          </Card>


          {/* YOUR ACTIVITY */}

          <Text style={styles.sectionTitle}>
            Your Activity
          </Text>

          <PeriodSelector
            selected={period}
            onChange={setPeriod}
          />

          {loading && (
            <ActivityIndicator color={Colors.primary} />
          )}

          {error && (
            <Text style={styles.error}>{error}</Text>
          )}

          {!loading && dashboard.activity.period === period && (
            <>
              <View style={styles.row}>
                <StatCard
                  title="Tickets contributed"
                  value={dashboard.activity.tickets ?? "—"}
                  icon="ticket-outline"
                />

                <StatCard
                  title="Ticket messages"
                  value={dashboard.activity.messages ?? "—"}
                  icon="chatbubble-outline"
                />
              </View>
            </>
          )}

          

          <View style={styles.row}>
            <StatCard
              title="Staff ranking"
              value={
                dashboard.activity.rank !== null
                  ? `#${dashboard.activity.rank}`
                  : "—"
              }
              icon="trophy-outline"
            />

            <StatCard
              title="Moderation logs"
              value={dashboard.activity.moderationLogs ?? "-"}
              icon="document-text-outline"
            />
          </View>


          {/* PAYMENT */}

          <Text style={styles.sectionTitle}>
            Payment
          </Text>

          {dashboard.payment ? (
            <Card>
              <Text style={Typography.secondary}>
                Outstanding payment
              </Text>

              <Text style={styles.payment}>
                {dashboard.payment.totalCoins.toLocaleString()} coins
              </Text>

              <Text style={Typography.secondary}>
                {dashboard.payment.totalLogs} unpaid logs
              </Text>

              <View style={styles.divider} />

              <CategoryRow
                name="Video logs"
                icon="videocam-outline"
                value={`${dashboard.payment.breakdown.video.coins.toLocaleString()} coins`}
              />

              <View style={styles.divider} />

              <CategoryRow
                name="Game logs"
                icon="game-controller-outline"
                value={`${dashboard.payment.breakdown.game.coins.toLocaleString()} coins`}
              />

              <View style={styles.divider} />

              <CategoryRow
                name="Discord logs"
                icon="chatbubble-outline"
                value={`${dashboard.payment.breakdown.discord.coins.toLocaleString()} coins`}
              />

              <View style={styles.divider} />

              <CategoryRow
                name="Appeal logs"
                icon="shield-outline"
                value={`${dashboard.payment.breakdown.appeal.coins.toLocaleString()} coins`}
              />

              <View style={styles.divider} />

              <Text style={Typography.secondary}>
                Tracking since {dashboard.payment.trackingSince}
              </Text>
            </Card>
          ) : (
            <Card>
              <Text style={Typography.secondary}>
                Payment data is unavailable.
              </Text>
            </Card>
          )}

        </>

      ) : null}

    </Screen>
  );
}


type CategoryRowProps = {
  name: string;
  icon: keyof typeof Ionicons.glyphMap;
  value: number | string;
};

function CategoryRow({
  name,
  icon,
  value,
}: CategoryRowProps) {

  return (
    <View style={styles.categoryRow}>

      <Ionicons
        name={icon}
        size={22}
        color={Colors.textSecondary}
      />

      <Text style={styles.categoryName}>
        {name}
      </Text>

      <Text style={styles.categoryValue}>
        {value}
      </Text>

    </View>
  );
}


const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },

  headerContent: {
    flex: 1,
  },

  refresh: {
    padding: Spacing.sm,
  },

  sectionTitle: {
    color: Colors.text,
    fontSize: FontSize.title,
    fontWeight: "700",
    marginTop: Spacing.sm,
  },

  row: {
    flexDirection: "row",
    gap: Spacing.md,
  },

  categoryRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    minHeight: 38,
  },

  categoryName: {
    flex: 1,
    color: Colors.text,
    fontSize: FontSize.body,
  },

  categoryValue: {
    color: Colors.text,
    fontSize: FontSize.subtitle,
    fontWeight: "600",
  },

  divider: {
    height: 1,
    backgroundColor: Colors.border,
  },

  payment: {
    color: Colors.success,
    fontSize: FontSize.heading,
    fontWeight: "700",
  },

  error: {
    color: Colors.error,
    fontSize: FontSize.body,
  },

  retry: {
    color: Colors.primary,
    fontWeight: "600",
  },
});