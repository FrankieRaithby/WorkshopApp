import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { Colors } from "../../constants/theme";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />

      <View style={{ flex: 1, backgroundColor: Colors.background }}>
        <Tabs
          screenOptions={{
            sceneStyle: {
              backgroundColor: Colors.background,
            },

            tabBarActiveTintColor: "#FFFFFF",
            tabBarInactiveTintColor: "#FFFFFF",

            tabBarStyle: {
              backgroundColor: Colors.backgroundSecondary,
              borderWidth: 2,
              borderColor: Colors.border,
              height: 80,
            },

            headerShown: false,
          }}
        >
          <Tabs.Screen
            name="home"
            options={{
              title: "Home",
              tabBarIcon: ({ color, size }) => (
                <Ionicons
                  name="home-outline"
                  color={color}
                  size={size}
                />
              ),
            }}
          />

          <Tabs.Screen
            name="leaderboard"
            options={{
              title: "Leaderboard",
              tabBarIcon: ({ color, size }) => (
                <Ionicons
                  name="trophy-outline"
                  color={color}
                  size={size}
                />
              ),
            }}
          />

          <Tabs.Screen
            name="notifications"
            options={{
              title: "Notifications",
              tabBarIcon: ({ color, size }) => (
                <Ionicons
                  name="notifications-outline"
                  color={color}
                  size={size}
                />
              ),
            }}
          />

          <Tabs.Screen
            name="settings"
            options={{
              title: "Settings",
              tabBarIcon: ({ color, size }) => (
                <Ionicons
                  name="settings-outline"
                  color={color}
                  size={size}
                />
              ),
            }}
          />
        </Tabs>
      </View>
    </>
  );
}