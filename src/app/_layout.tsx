
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function RootLayout() {
  return <Tabs>
      
    <Tabs.Screen
      name="home"
      options={{
        title: "Home",
        tabBarLabel: "Home",
        tabBarIcon: ()=> <Ionicons name="home-outline" />,
      }}
    />

    <Tabs.Screen
      name="leaderboard"
      options={{
        title: "Leaderboard",
        tabBarLabel: "Leaderboard",
        tabBarIcon: ()=> <Ionicons name="trophy-outline" />,
      }}
    />

    <Tabs.Screen
      name="notifications"
      options={{
        title: "Notifications",
        tabBarLabel: "Notifications",
        tabBarIcon: ()=> <Ionicons name="notifications-outline" />,
      }}
    />

    <Tabs.Screen
      name="settings"
      options={{
        title: "Settings",
        tabBarLabel: "Settings",
        tabBarIcon: ()=> <Ionicons name="settings-outline" />,
      }}
    />
    
  </Tabs>;
}
