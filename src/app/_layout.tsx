import { useEffect, useRef } from "react";

import {
  Stack,
  useRootNavigationState,
  useRouter,
} from "expo-router";

import * as Notifications from "expo-notifications";

import {
  ActivityIndicator,
  StyleSheet,
  View,
} from "react-native";

import {
  AuthProvider,
  useAuth,
} from "../contexts/AuthContext";

import { Colors } from "../constants/theme";


function RootNavigator() {

  const {
    isAuthenticated,
    isLoading,
  } = useAuth();

  const router = useRouter();

  const navigationState =
    useRootNavigationState();

  const notificationResponse =
    Notifications.useLastNotificationResponse();

  const handledNotification =
    useRef<string | null>(null);


  useEffect(() => {

    if (
      isLoading ||
      !navigationState?.key ||
      !notificationResponse
    ) {
      return;
    }

    const request =
      notificationResponse.notification.request;

    if (
      handledNotification.current ===
      request.identifier
    ) {
      return;
    }

    handledNotification.current =
      request.identifier;

    const data = request.content.data;

    if (
      isAuthenticated &&
      typeof data?.notificationId === "string"
    ) {
      router.navigate("/(tabs)/notifications");
    }

    Notifications.clearLastNotificationResponseAsync()
      .catch((error) => {
        console.error(
          "Unable to clear notification response:",
          error,
        );
      });

  }, [
    notificationResponse,
    navigationState?.key,
    isAuthenticated,
    isLoading,
    router,
  ]);


  if (isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          size="large"
          color={Colors.primary}
        />
      </View>
    );
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: Colors.background,
        },
      }}
    >
      <Stack.Screen name="index" />

      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="login" />
      </Stack.Protected>

      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
    </Stack>
  );
}


export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}


const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
  },
});