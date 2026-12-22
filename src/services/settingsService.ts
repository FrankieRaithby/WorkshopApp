import {
  NotificationPreferences,
  StaffProfile,
} from "../types/settings";

import { authenticatedRequest } from "./apiService";

import {
  AuthError,
  getCurrentUser,
  getStoredToken,
} from "./authService";

export async function getPreferences():
  Promise<NotificationPreferences> {

  return authenticatedRequest<NotificationPreferences>(
    "/notifications/preferences"
  );
}

export async function savePreferences(
  preferences: NotificationPreferences,
): Promise<void> {

  await authenticatedRequest<NotificationPreferences>(
    "/notifications/preferences",
    {
      method: "PUT",
      body: JSON.stringify(preferences),
    },
  );
}

export async function getStaffProfile():
  Promise<StaffProfile> {

  const token = await getStoredToken();

  if (!token) {
    throw new AuthError(
      "Authentication required.",
      401,
    );
  }

  const user = await getCurrentUser(token);

  return {
    id: user.id,
    username: user.username,
    role: user.roleName ?? "Staff",
  };
}