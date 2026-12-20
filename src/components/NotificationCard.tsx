
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import {
    Colors,
    FontSize,
    Radius,
    Spacing,
} from "../constants/theme";

import {
    AppNotification,
    NotificationType,
} from "../types/notification";

type Props = {
  notification: AppNotification;
  onPress: () => void;
};

const notificationIcons: Record<
  NotificationType,
  keyof typeof Ionicons.glyphMap
> = {
  ticket: "ticket-outline",
  payment: "wallet-outline",
  assistance: "shield-outline",
  leaderboard: "trophy-outline",
};

function formatTime(timestamp: string): string {
  const minutes = Math.max(
    0,
    Math.floor(
      (Date.now() - new Date(timestamp).getTime()) / 60000
    )
  );

  if (minutes < 1) return "Just now";

  if (minutes < 60) {
    return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  }

  const days = Math.floor(hours / 24);

  return `${days} day${days === 1 ? "" : "s"} ago`;
}

export default function NotificationCard({
  notification,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        !notification.read && styles.unread,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={
        `${notification.read ? "" : "Unread. "}` +
        `${notification.title}. ${notification.message}`
      }
    >
      <View style={styles.iconContainer}>
        <Ionicons
          name={notificationIcons[notification.type]}
          size={24}
          color={Colors.primary}
        />
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>
            {notification.title}
          </Text>

          {!notification.read && (
            <View style={styles.indicator} />
          )}
        </View>

        <Text style={styles.message}>
          {notification.message}
        </Text>

        <Text style={styles.timestamp}>
          {formatTime(notification.createdAt)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: Colors.background,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    gap: Spacing.md,
  },

  unread: {
    borderColor: Colors.primary,
  },

  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: Colors.backgroundSecondary,
    alignItems: "center",
    justifyContent: "center",
  },

  content: {
    flex: 1,
    gap: Spacing.xs,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },

  title: {
    flex: 1,
    color: Colors.text,
    fontSize: FontSize.body,
    fontWeight: "600",
  },

  message: {
    color: Colors.textSecondary,
    fontSize: FontSize.small,
  },

  timestamp: {
    color: Colors.textSecondary,
    fontSize: FontSize.caption,
  },

  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
});
