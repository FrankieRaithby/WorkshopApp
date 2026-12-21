import { useState } from "react";

import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";

import { useAuth } from "../contexts/AuthContext";

import {
    Colors,
    Spacing,
} from "../constants/theme";

export default function LoginScreen() {
  const { signIn } = useAuth();

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  async function handleLogin() {
    if (loading) return;

    setLoading(true);
    setError(null);

    try {
      await signIn();

    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to sign in.",
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>

        <View style={styles.logo}>
          <Ionicons
            name="shield-checkmark"
            size={42}
            color={Colors.text}
          />
        </View>

        <Text style={styles.title}>
          The Workshop
        </Text>

        <Text style={styles.subtitle}>
          Staff Companion
        </Text>

        <View style={styles.introduction}>
          <Text style={styles.heading}>
            Welcome back
          </Text>

          <Text style={styles.description}>
            Sign in with your Discord account
            to access your staff dashboard.
          </Text>
        </View>

        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>
              {error}
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={[
            styles.loginButton,
            loading && styles.disabledButton,
          ]}
          onPress={handleLogin}
          disabled={loading}
          accessibilityRole="button"
          accessibilityLabel="Sign in with Discord"
          accessibilityState={{
            disabled: loading,
            busy: loading,
          }}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Ionicons
                name="logo-discord"
                size={24}
                color="#FFFFFF"
              />

              <Text style={styles.buttonText}>
                Sign in with Discord
              </Text>
            </>
          )}
        </TouchableOpacity>

        <View style={styles.securityNotice}>
          <Ionicons
            name="lock-closed-outline"
            size={14}
            color={Colors.textSecondary}
          />

          <Text style={styles.securityText}>
            Restricted to authorised staff
          </Text>
        </View>

      </View>

      <Text style={styles.footer}>
        The Workshop · Staff Companion
      </Text>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.lg,
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.sm,
  },

  logo: {
    width: 88,
    height: 88,
    borderRadius: 24,
    backgroundColor: Colors.backgroundSecondary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.md,
  },

  title: {
    color: Colors.text,
    fontSize: 30,
    fontWeight: "700",
  },

  subtitle: {
    color: Colors.textSecondary,
    fontSize: 16,
  },

  introduction: {
    alignItems: "center",
    gap: Spacing.sm,
    marginVertical: Spacing.lg,
  },

  heading: {
    color: Colors.text,
    fontSize: 22,
    fontWeight: "600",
  },

  description: {
    color: Colors.textSecondary,
    fontSize: 15,
    lineHeight: 23,
    textAlign: "center",
    maxWidth: 320,
  },

  loginButton: {
    width: "100%",
    minHeight: 56,
    backgroundColor: "#5865F2",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
  },

  disabledButton: {
    opacity: 0.6,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  securityNotice: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    marginTop: Spacing.sm,
  },

  securityText: {
    color: Colors.textSecondary,
    fontSize: 12,
  },

  errorContainer: {
    width: "100%",
    padding: Spacing.md,
    borderRadius: 8,
    backgroundColor: "#ED424520",
  },

  errorText: {
    color: Colors.error,
    textAlign: "center",
    fontSize: 14,
  },

  footer: {
    color: Colors.textSecondary,
    textAlign: "center",
    fontSize: 12,
    paddingBottom: Spacing.md,
  },
});