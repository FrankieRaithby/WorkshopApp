import { Text, View } from "react-native";

import Screen from "../../components/Screen";
import { Layout, Typography } from "../../constants/theme";
import { useAuth } from "../../contexts/AuthContext";

export default function Home() {
  const { user } = useAuth();

  return (
    <Screen>
      <Text style={Typography.heading}>
        Dashboard
      </Text>

      <Text style={Typography.secondary}>
        Welcome back, {user?.displayName ?? "Staff"}
      </Text>

      <Text
        style={[
          Typography.caption,
          { color: user?.roleColor },
        ]}
      >
        {user?.roleName}
      </Text>

      <View style={Layout.row}>
        <View style={[Layout.card, Layout.column]}>
          <Text style={Typography.caption}>
            Tickets resolved
          </Text>

          <Text style={Typography.heading}>
            42
          </Text>
        </View>

        <View style={[Layout.card, Layout.column]}>
          <Text style={Typography.caption}>
            Coins earned
          </Text>

          <Text style={Typography.heading}>
            12,000
          </Text>
        </View>
      </View>
    </Screen>
  );
}