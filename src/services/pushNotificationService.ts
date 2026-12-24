import Constants from "expo-constants";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

import * as SecureStore from "expo-secure-store";
import { API_URL } from "../constants/api";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function registerForPushNotifications():
  Promise<string | null> {

  if (Platform.OS === "web") {
    return null;
  }

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync(
      "default",
      {
        name: "Workshop Notifications",
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 250, 250, 250],
      }
    );
  }

  const permissions =
    await Notifications.getPermissionsAsync();

  let status = permissions.status;

  if (status !== "granted") {
    const requested =
      await Notifications.requestPermissionsAsync();

    status = requested.status;
  }

  if (status !== "granted") {
    return null;
  }

  const projectId =
    Constants.expoConfig?.extra?.eas?.projectId ??
    Constants.easConfig?.projectId;

  if (!projectId) {
    throw new Error("Expo project ID not found.");
  }

  const token =
    await Notifications.getExpoPushTokenAsync({
      projectId,
    });

  return token.data;
}

const PUSH_TOKEN_KEY = "workshop_push_token";

export async function registerDevice(
  accessToken: string
): Promise<void> {

  const pushToken = await registerForPushNotifications();

  if (!pushToken) return;

  await SecureStore.setItemAsync(
    PUSH_TOKEN_KEY,
    pushToken
  );

  const response = await fetch(
    `${API_URL}/notifications/register-device`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        token: pushToken,
        platform: Platform.OS,
      }),
    }
  );

  if (!response.ok) {
    const body = await response.text();

    console.error("Registration status:", response.status);
    console.error("Registration response:", body);

    throw new Error(
      `Device registration failed (${response.status}): ${body}`
    );
  }

  console.log("Push notification device registered.");
}


export async function unregisterDevice(
  accessToken: string
): Promise<void> {

  const pushToken = await SecureStore.getItemAsync(
    PUSH_TOKEN_KEY
  );

  if (!pushToken) {
    console.warn("No stored push token found.");
    return;
  }

  const response = await fetch(
    `${API_URL}/notifications/unregister-device`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        token: pushToken,
      }),
    }
  );

  if (!response.ok) {
    const body = await response.text();

    throw new Error(
      `Device deactivation failed (${response.status}): ${body}`
    );
  }

  await SecureStore.deleteItemAsync(PUSH_TOKEN_KEY);

  console.log("Push notification device deactivated.");
}