import { StyleSheet, Text, View } from "react-native";
import { Colors, FontSize, Radius, Spacing } from "../constants/theme";

import { LeaderboardEntry } from "../types/leaderboard";

type Props = {
  entry: LeaderboardEntry;
  rank: number;
};

export default function LeaderboardRow({
  entry,
  rank,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.rank}>#{rank}</Text>

      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {entry.username.charAt(0).toUpperCase()}
        </Text>
      </View>

      <Text style={styles.username} numberOfLines={1}>
        {entry.username}
      </Text>

      <Text style={styles.tickets}>
        {entry.tickets.toLocaleString()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radius.md,
    padding: Spacing.md,
    gap: Spacing.sm,
  },

  rank: {
    width: 32,
    color: Colors.textSecondary,
    fontSize: FontSize.small,
  },

  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.success,
    alignItems: "center",
    justifyContent: "center",
  },

  avatarText: {
    color: Colors.text,
    fontSize: FontSize.body,
  },

  username: {
    flex: 1,
    color: Colors.text,
    fontSize: FontSize.body,
  },

  tickets: {
    color: Colors.text,
    fontSize: FontSize.body,
    fontWeight: "600",
  },
});