import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { Colors } from "../constants/theme";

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

        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.primary,

        tabBarStyle: {
          backgroundColor: Colors.backgroundSecondary,
          borderWidth: 2,
          borderColor: Colors.success,
          // borderTopLeftRadius: Radius.lg,
          // borderTopRightRadius: Radius.lg,
          height: 80,
        },

        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarLabel: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="leaderboard"
        options={{
          title: "Leaderboard",
          tabBarLabel: "Leaderboard",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="trophy-outline" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="notifications"
        options={{
          title: "Notifications",
          tabBarLabel: "Notifications",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="notifications-outline" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarLabel: "Settings",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  </View>
     </>
);
}