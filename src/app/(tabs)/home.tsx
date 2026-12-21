import { Text, View } from "react-native";
import Screen from "../../components/Screen";
import { Layout, Typography } from "../../constants/theme";

export default function Home() {
  return (
    <Screen>
      <Text style={Typography.heading}>Dashboard</Text>
      <Text style={Typography.secondary}>Welcome back, Val</Text>

      <View style={Layout.row}>
        <View style={[Layout.card, Layout.column]}>
          <Text style={Typography.caption}>Tickets resolved</Text>
          <Text style={Typography.heading}>42</Text>
        </View>
      </View>

      <View style={Layout.row}>
        <View style={[Layout.card, Layout.column]}>
          <Text style={Typography.caption}>Tickets resolved</Text>
          <Text style={Typography.heading}>42</Text>
        </View>

        <View style={[Layout.card, Layout.column]}>
          <Text style={Typography.caption}>Coins earned</Text>
          <Text style={Typography.heading}>12,000</Text>
        </View>
      </View>
    </Screen>
  );
}