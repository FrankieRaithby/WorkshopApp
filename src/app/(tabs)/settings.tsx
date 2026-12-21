import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import Card from "../../components/Card";
import Screen from "../../components/Screen";
import SettingsRow from "../../components/SettingsRow";

import { useAuth } from "../../contexts/AuthContext";

import {
  Colors,
  FontSize,
  Spacing,
} from "../../constants/theme";

import {
  NotificationPreferences,
} from "../../types/settings";

import {
  getPreferences,
  savePreferences,
} from "../../services/settingsService";

export default function Settings() {
  const { user, signOut } = useAuth();
  console.log("Authenticated user:", user);

  const [preferences, setPreferences] =
    useState<NotificationPreferences | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    async function loadSettings() {
      try {
        const preferencesData =
          await getPreferences();

        setPreferences(preferencesData);

      } catch {
        setError("Unable to load settings.");

      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  useEffect(() => {
    setAvatarFailed(false);
  }, [user?.avatarUrl]);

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
    if (signingOut) return;

    Alert.alert(
      "Sign out",
      "Are you sure you want to sign out?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Sign out",
          style: "destructive",
          onPress: async () => {
            setSigningOut(true);

            try {
              await signOut();

            } catch {
              Alert.alert(
                "Sign out failed",
                "Unable to contact the server. Please try again."
              );

            } finally {
              setSigningOut(false);
            }
          },
        },
      ]
    );
  }

  function handleAssistance() {
    Alert.alert(
      "Administrator assistance",
      "This feature is not yet available."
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

      {user && (
        <Card>
          <View style={styles.profile}>

            {user.avatarUrl && !avatarFailed ? (
              <Image
                source={{ uri: user.avatarUrl }}
                style={styles.avatar}
                onError={() => setAvatarFailed(true)}
                accessibilityLabel="Discord profile picture"
              />
            ) : (
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {user.displayName
                    .charAt(0)
                    .toUpperCase()}
                </Text>
              </View>
            )}

            <View style={styles.profileContent}>
              <Text style={styles.username}>
                {user.displayName}
              </Text>

              <Text style={styles.secondary}>
                @{user.username}
              </Text>

              <View style={styles.roleContainer}>
                <View
                  style={[
                    styles.roleDot,
                    {
                      backgroundColor:
                        user.roleColor ??
                        Colors.textSecondary,
                    },
                  ]}
                />

                <Text
                  style={[
                    styles.role,
                    {
                      color:
                        user.roleColor ??
                        Colors.textSecondary,
                    },
                  ]}
                >
                  {user.roleName ?? "Staff"}
                </Text>
              </View>
            </View>

          </View>
        </Card>
      )}

      <Text style={styles.sectionTitle}>
        Notification preferences
      </Text>

      {loading ? (
        <ActivityIndicator color={Colors.primary} />
      ) : preferences ? (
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
      ) : null}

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
          disabled={signingOut}
          accessibilityRole="button"
          accessibilityState={{
            disabled: signingOut,
            busy: signingOut,
          }}
        >
          {signingOut ? (
            <ActivityIndicator color={Colors.error} />
          ) : (
            <Ionicons
              name="log-out-outline"
              size={24}
              color={Colors.error}
            />
          )}

          <Text style={styles.signOut}>
            {signingOut ? "Signing out..." : "Sign out"}
          </Text>
        </TouchableOpacity>
      </Card>

      <Text style={styles.version}>
        Workshop Companion • Version 1.0.0
      </Text>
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
    backgroundColor: Colors.backgroundSecondary,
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

  roleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },

  roleDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  role: {
    fontSize: FontSize.small,
    fontWeight: "500",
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