
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

import * as ExpoNotifications from "expo-notifications";

import {
  ActivityIndicator,
  AppState,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import NotificationCard from "../../components/NotificationCard";
import Screen from "../../components/Screen";

import {
  Colors,
  FontSize,
  Radius,
  Spacing,
} from "../../constants/theme";

import {
  AppNotification,
  NotificationFilter,
} from "../../types/notification";

import {
  getNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "../../services/notificationService";

export default function Notifications() {
  const [notifications, setNotifications] =
    useState<AppNotification[]>([]);

  const [filter, setFilter] =
    useState<NotificationFilter>("all");

  const [loading, setLoading] = useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {

      let cancelled = false;
      let requestId = 0;

      async function loadNotifications(
        showLoading = false
      ) {
        const currentRequest = ++requestId;

        if (showLoading) {
          setLoading(true);
        }

        setError(null);

        try {
          const data = await getNotifications();

          if (
            !cancelled &&
            currentRequest === requestId
          ) {
            setNotifications(data);
          }

        } catch {

          if (
            !cancelled &&
            currentRequest === requestId
          ) {
            setError("Unable to load notifications.");
          }

        } finally {

          if (
            !cancelled &&
            currentRequest === requestId
          ) {
            setLoading(false);
          }
        }
      }

      // Initial screen load.
      loadNotifications(true);

      // Refresh when a push notification arrives.
      const notificationSubscription =
        ExpoNotifications.addNotificationReceivedListener(
          () => {
            loadNotifications();
          }
        );

      // Refresh when the application returns
      // from the background.
      const appStateSubscription =
        AppState.addEventListener(
          "change",
          (state) => {
            if (state === "active") {
              loadNotifications();
            }
          }
        );

      return () => {
        cancelled = true;

        notificationSubscription.remove();
        appStateSubscription.remove();
      };

    }, [])
  );

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const filteredNotifications = notifications.filter(
    (notification) =>
      filter === "all" || !notification.read
  );

  async function handleNotificationPress(id: string) {
    try {
      await markNotificationAsRead(id);

      setNotifications((previous) =>
        previous.map((notification) =>
          notification.id === id
            ? { ...notification, read: true }
            : notification
        )
      );

      setError(null);
    } catch {
      setError("Unable to update notification.");
    }
  }

  async function handleMarkAllAsRead() {
    try {
      await markAllNotificationsAsRead();

      setNotifications((previous) =>
        previous.map((notification) => ({
          ...notification,
          read: true,
        }))
      );

      setError(null);
    } catch {
      setError("Unable to update notifications.");
    }
  }

  return (
    <Screen>
      <Text style={styles.heading}>
        Notifications
      </Text>

      <View style={styles.header}>
        <Text style={styles.subtitle}>
          {unreadCount} unread notifications
        </Text>

        <TouchableOpacity
          onPress={handleMarkAllAsRead}
          disabled={unreadCount === 0 || loading}
          style={styles.actionButton}
        >
          <Text
            style={[
              styles.action,
              unreadCount === 0 && styles.disabled,
            ]}
          >
            Mark all as read
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filters}>
        {(["all", "unread"] as NotificationFilter[]).map(
          (item) => (
            <TouchableOpacity
              key={item}
              accessibilityRole="button"
              accessibilityState={{
                selected: filter === item,
              }}
              onPress={() => setFilter(item)}
              style={[
                styles.filterButton,
                filter === item && styles.activeFilter,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  filter === item && styles.activeText,
                ]}
              >
                {item === "all" ? "All" : "Unread"}
              </Text>
            </TouchableOpacity>
          )
        )}
      </View>

      {error && (
        <Text style={styles.error}>{error}</Text>
      )}

      {loading ? (
        <ActivityIndicator color={Colors.primary} />
      ) : filteredNotifications.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons
            name="notifications-off-outline"
            size={48}
            color={Colors.textSecondary}
          />

          <Text style={styles.emptyTitle}>
            {error
              ? "Notifications unavailable"
              : "You're all caught up!"}
          </Text>

          <Text style={styles.subtitle}>
            {error
              ? "Try reopening this screen."
              : "No notifications to display."}
          </Text>
        </View>
      ) : (
        filteredNotifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            notification={notification}
            onPress={() =>
              handleNotificationPress(notification.id)
            }
          />
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: {
    color: Colors.text,
    fontSize: FontSize.heading,
    fontWeight: "bold",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },

  subtitle: {
    color: Colors.textSecondary,
    fontSize: FontSize.small,
  },

  actionButton: {
    minHeight: 44,
    justifyContent: "center",
  },

  action: {
    color: Colors.primary,
    fontSize: FontSize.small,
    fontWeight: "600",
  },

  disabled: {
    color: Colors.textSecondary,
  },

  filters: {
    flexDirection: "row",
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radius.md,
    padding: Spacing.xs,
  },

  filterButton: {
    flex: 1,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.sm,
  },

  activeFilter: {
    backgroundColor: Colors.primary,
  },

  filterText: {
    color: Colors.textSecondary,
    fontSize: FontSize.body,
  },

  activeText: {
    color: Colors.backgroundSecondary,
    fontWeight: "600",
  },

  empty: {
    alignItems: "center",
    paddingVertical: Spacing.xl,
    gap: Spacing.md,
  },

  emptyTitle: {
    color: Colors.text,
    fontSize: FontSize.subtitle,
    fontWeight: "600",
  },

  error: {
    color: Colors.error,
    fontSize: FontSize.small,
  },
});
