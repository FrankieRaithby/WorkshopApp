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
        name="index"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarLabel: "Home",
          tabBarIcon: () => (<Ionicons name="home-outline"/>),
        }}
      />

      <Tabs.Screen
        name="leaderboard"
        options={{
          title: "Leaderboard",
          tabBarLabel: "Leaderboard",
          tabBarIcon: () => (<Ionicons name="trophy-outline"/>),
        }}
      />

      <Tabs.Screen
        name="notifications"
        options={{
          title: "Notifications",
          tabBarLabel: "Notifications",
          tabBarIcon: () => (<Ionicons name="notifications-outline"/>),
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarLabel: "Settings",
          tabBarIcon: () => (<Ionicons name="settings-outline"/>),
        }}
      />
    </Tabs>
  </View>
     </>
);
}