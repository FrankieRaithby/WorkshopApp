import { useEffect, useState } from "react";

import {
    ActivityIndicator,
    StyleSheet,
    Text,
    View,
} from "react-native";

import LeaderboardRow from "../../components/LeaderboardRow";
import PeriodSelector from "../../components/PeriodSelector";
import Screen from "../../components/Screen";

import {
    Colors,
    Spacing,
    Typography,
} from "../../constants/theme";

import { getLeaderboard } from "../../services/leaderboardService";

import {
    LeaderboardEntry,
    LeaderboardPeriod,
} from "../../types/leaderboard";

export default function Leaderboard() {
  const [period, setPeriod] =
    useState<LeaderboardPeriod>("weekly");

  const [entries, setEntries] =
    useState<LeaderboardEntry[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadLeaderboard() {
      setLoading(true);
      setError(null);

      try {
        const data = await getLeaderboard(period);

        if (!cancelled) {
          setEntries(data);
        }
      } catch {
        if (!cancelled) {
          setError("Unable to load leaderboard.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadLeaderboard();

    return () => {
      cancelled = true;
    };
  }, [period]);

  return (
    <Screen>
      <View>
        <Text style={Typography.heading}>
          Leaderboard
        </Text>

        <Text style={Typography.secondary}>
          Staff ticket contributions
        </Text>
      </View>

      <PeriodSelector
        selected={period}
        onChange={setPeriod}
      />

      {loading ? (
        <ActivityIndicator color={Colors.primary} />
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : entries.length === 0 ? (
        <Text style={Typography.secondary}>
          No leaderboard entries found.
        </Text>
      ) : (
        <View style={styles.rows}>
          {entries.slice(0).map((entry, index) => (
            <LeaderboardRow
              key={entry.id}
              entry={entry}
              rank={index + 4}
            />
          ))}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  leaderboard: {
    gap: Spacing.lg,
  },

  rows: {
    gap: Spacing.sm,
  },

  error: {
    ...Typography.body,
    color: Colors.error,
  },
});