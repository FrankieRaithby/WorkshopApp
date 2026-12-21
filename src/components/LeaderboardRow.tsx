import { useEffect, useState } from "react";

import {
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  Colors,
  FontSize,
  Radius,
  Spacing,
} from "../constants/theme";

import { LeaderboardEntry } from "../types/leaderboard";

type Props = {
  entry: LeaderboardEntry;
  rank: number;
};

export default function LeaderboardRow({
  entry,
  rank,
}: Props) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    setAvatarFailed(false);
  }, [entry.avatarUrl]);

  const displayName =
    entry.displayName || entry.username;

  const roleColor =
    entry.roleColor || Colors.textSecondary;

  const roleName =
    entry.roleName || "Staff";

  return (
    <View
      style={styles.container}
      accessible
      accessibilityLabel={
        `Rank ${rank}, ${displayName}, ${roleName}, ` +
        `${entry.tickets} tickets`
      }
    >
      <Text
        style={[
          styles.rank,
          rank === 1 && styles.first,
          rank === 2 && styles.second,
          rank === 3 && styles.third,
        ]}
      >
        #{rank}
      </Text>

      {entry.avatarUrl && !avatarFailed ? (
        <Image
          source={{ uri: entry.avatarUrl }}
          style={styles.avatar}
          onError={() => setAvatarFailed(true)}
        />
      ) : (
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {displayName.charAt(0).toUpperCase()}
          </Text>
        </View>
      )}

      <View style={styles.profile}>
        <Text
          style={styles.username}
          numberOfLines={1}
        >
          {displayName}
        </Text>

        <View style={styles.roleContainer}>
          <View
            style={[
              styles.roleDot,
              { backgroundColor: roleColor },
            ]}
          />

          <Text
            style={[
              styles.role,
              { color: roleColor },
            ]}
            numberOfLines={1}
          >
            {roleName}
          </Text>
        </View>
      </View>

      <View style={styles.statistics}>
        <Text style={styles.tickets}>
          {entry.tickets.toLocaleString()}
        </Text>

        <Text style={styles.caption}>
          {entry.tickets === 1 ? "Ticket" : "Tickets"}
        </Text>
      </View>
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
    minHeight: 68,
  },

  rank: {
    width: 32,
    color: Colors.textSecondary,
    fontSize: FontSize.small,
    fontWeight: "600",
  },

  first: {
    color: "#FFD700",
  },

  second: {
    color: "#C0C0C0",
  },

  third: {
    color: "#CD7F32",
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.border,
    alignItems: "center",
    justifyContent: "center",
  },

  avatarText: {
    color: Colors.text,
    fontSize: FontSize.body,
    fontWeight: "600",
  },

  profile: {
    flex: 1,
    minWidth: 0,
    gap: Spacing.xs,
  },

  username: {
    color: Colors.text,
    fontSize: FontSize.body,
    fontWeight: "600",
  },

  roleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },

  roleDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },

  role: {
    flexShrink: 1,
    fontSize: FontSize.caption,
    fontWeight: "500",
  },

  statistics: {
    alignItems: "flex-end",
    marginLeft: Spacing.sm,
  },

  tickets: {
    color: Colors.text,
    fontSize: FontSize.subtitle,
    fontWeight: "700",
    fontVariant: ["tabular-nums"],
  },

  caption: {
    color: Colors.textSecondary,
    fontSize: FontSize.caption,
  },
});