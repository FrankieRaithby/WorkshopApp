
import { useEffect, useState } from "react";

import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import Card from "../../components/Card";
import Screen from "../../components/Screen";
import SettingsRow from "../../components/SettingsRow";

import {
    Colors,
    FontSize,
    Spacing,
} from "../../constants/theme";

import {
    NotificationPreferences,
    StaffProfile,
} from "../../types/settings";

import {
    getPreferences,
    getStaffProfile,
    savePreferences,
} from "../../services/settingsService";

export default function Settings() {
  const [profile, setProfile] =
    useState<StaffProfile | null>(null);

  const [preferences, setPreferences] =
    useState<NotificationPreferences | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    async function loadSettings() {
      try {
        const [profileData, preferencesData] =
          await Promise.all([
            getStaffProfile(),
            getPreferences(),
          ]);

        setProfile(profileData);
        setPreferences(preferencesData);

      } catch {
        setError("Unable to load settings.");

      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  async function updatePreference(
    key: keyof NotificationPreferences,
    value: boolean
  ) {
    if (!preferences || saving) return;

    const previous = preferences;

    const updated = {
      ...preferences,
      [key]: value,
    };

    setSaving(true);
    setPreferences(updated);
    setError(null);

    try {
      await savePreferences(updated);

    } catch {
      setPreferences(previous);
      setError("Unable to save preference.");

    } finally {
      setSaving(false);
    }
  }

  function handleSignOut() {
    Alert.alert(
      "Sign out",
      "Authentication has not been implemented yet."
    );
  }

  function handleAssistance() {
    Alert.alert(
      "Administrator assistance",
      "The assistance form will be implemented next."
    );
  }

  return (
    <Screen>
      <Text style={styles.heading}>
        Settings
      </Text>

      {error && (
        <Text style={styles.error}>
          {error}
        </Text>
      )}

      {loading ? (
        <ActivityIndicator color={Colors.primary} />
      ) : (
        <>
          {profile && (
            <Card>
              <View style={styles.profile}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {profile.username
                      .charAt(0)
                      .toUpperCase()}
                  </Text>
                </View>

                <View style={styles.profileContent}>
                  <Text style={styles.username}>
                    {profile.username}
                  </Text>

                  <Text style={styles.secondary}>
                    {profile.role}
                  </Text>

                  <Text style={styles.secondary}>
                    Demo account
                  </Text>
                </View>
              </View>
            </Card>
          )}

          <Text style={styles.sectionTitle}>
            Notification preferences
          </Text>

          {preferences && (
            <Card>
              <SettingsRow
                title="Ticket replies"
                description="Responses to claimed tickets"
                icon="ticket-outline"
                value={preferences.ticketReplies}
                disabled={saving}
                onChange={(value) =>
                  updatePreference("ticketReplies", value)
                }
              />

              <View style={styles.divider} />

              <SettingsRow
                title="Payment updates"
                description="Changes to your payments"
                icon="wallet-outline"
                value={preferences.paymentUpdates}
                disabled={saving}
                onChange={(value) =>
                  updatePreference("paymentUpdates", value)
                }
              />

              <View style={styles.divider} />

              <SettingsRow
                title="Administrator responses"
                description="Updates to assistance requests"
                icon="shield-outline"
                value={preferences.administratorResponses}
                disabled={saving}
                onChange={(value) =>
                  updatePreference(
                    "administratorResponses",
                    value
                  )
                }
              />

              <View style={styles.divider} />

              <SettingsRow
                title="Leaderboard updates"
                description="Weekly ranking summaries"
                icon="trophy-outline"
                value={preferences.leaderboardUpdates}
                disabled={saving}
                onChange={(value) =>
                  updatePreference(
                    "leaderboardUpdates",
                    value
                  )
                }
              />
            </Card>
          )}

          <Text style={styles.sectionTitle}>
            Support
          </Text>

          <Card>
            <TouchableOpacity
              style={styles.action}
              onPress={handleAssistance}
              accessibilityRole="button"
            >
              <Ionicons
                name="chatbubble-outline"
                size={24}
                color={Colors.text}
              />

              <Text style={styles.actionText}>
                Request administrator assistance
              </Text>

              <Ionicons
                name="chevron-forward"
                size={20}
                color={Colors.textSecondary}
              />
            </TouchableOpacity>
          </Card>

          <Text style={styles.sectionTitle}>
            Account
          </Text>

          <Card>
            <TouchableOpacity
              style={styles.action}
              onPress={handleSignOut}
              accessibilityRole="button"
            >
              <Ionicons
                name="log-out-outline"
                size={24}
                color={Colors.error}
              />

              <Text style={styles.signOut}>
                Sign out
              </Text>
            </TouchableOpacity>
          </Card>

          <Text style={styles.version}>
            Workshop Companion • Version 1.0.0
          </Text>
        </>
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

  profile: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },

  profileContent: {
    flex: 1,
    gap: Spacing.xs,
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },

  avatarText: {
    color: Colors.text,
    fontSize: FontSize.title,
    fontWeight: "bold",
  },

  username: {
    color: Colors.text,
    fontSize: FontSize.subtitle,
    fontWeight: "600",
  },

  secondary: {
    color: Colors.textSecondary,
    fontSize: FontSize.small,
  },

  sectionTitle: {
    color: Colors.textSecondary,
    fontSize: FontSize.caption,
    fontWeight: "600",
    textTransform: "uppercase",
  },

  divider: {
    height: 1,
    backgroundColor: Colors.border,
  },

  action: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    minHeight: 44,
  },

  actionText: {
    flex: 1,
    color: Colors.text,
    fontSize: FontSize.body,
  },

  signOut: {
    color: Colors.error,
    fontSize: FontSize.body,
  },

  version: {
    color: Colors.textSecondary,
    fontSize: FontSize.caption,
    textAlign: "center",
    paddingVertical: Spacing.md,
  },

  error: {
    color: Colors.error,
    fontSize: FontSize.small,
  },
});
