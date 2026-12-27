import { useEffect, useState } from "react";
import { AppState } from "react-native";

import * as Notifications from "expo-notifications";

import { usePathname } from "expo-router";

import {
    getUnreadCount,
    subscribeToUnreadChanges,
} from "../services/notificationService";


export function useUnreadNotificationCount() {

  const [count, setCount] = useState(0);

  const pathname = usePathname();

  useEffect(() => {

    let cancelled = false;
    let requestId = 0;

    async function refresh() {

      const currentRequest = ++requestId;

      try {

        const unreadCount =
          await getUnreadCount();

        if (
          !cancelled &&
          currentRequest === requestId
        ) {
          setCount(unreadCount);
        }

      } catch (error) {

        console.error(
          "Unable to retrieve unread count:",
          error
        );

      }
    }

    refresh();

    const unsubscribe =
      subscribeToUnreadChanges(refresh);

    const notificationSubscription =
      Notifications.addNotificationReceivedListener(
        refresh
      );

    const appStateSubscription =
      AppState.addEventListener(
        "change",
        (state) => {
          if (state === "active") {
            refresh();
          }
        }
      );

    return () => {

      cancelled = true;

      unsubscribe();
      notificationSubscription.remove();
      appStateSubscription.remove();

    };

  }, [pathname]);

  return count;
}