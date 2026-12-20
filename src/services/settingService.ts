import AsyncStorage from "@react-native-async-storage/async-storage";

import {
    NotificationPreferences,
    StaffProfile,
} from "../types/settings";

const PREFERENCES_KEY = "notification_preferences";

const defaultPreferences: NotificationPreferences = {
  ticketReplies: true,
  paymentUpdates: true,
  administratorResponses: true,
  leaderboardUpdates: false,
};

export async function getPreferences():
  Promise<NotificationPreferences> {

  const stored = await AsyncStorage.getItem(
    PREFERENCES_KEY
  );

  if (!stored) {
    return { ...defaultPreferences };
  }

  return {
    ...defaultPreferences,
    ...JSON.parse(stored),
  };
}

export async function savePreferences(
  preferences: NotificationPreferences
): Promise<void> {

  await AsyncStorage.setItem(
    PREFERENCES_KEY,
    JSON.stringify(preferences)
  );
}

export async function getStaffProfile():
  Promise<StaffProfile> {

  return {
    id: "4",
    username: "Val",
    role: "Administrator",
  };
}