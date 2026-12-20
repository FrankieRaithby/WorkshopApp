
import { Ionicons } from "@expo/vector-icons";
import { Text } from "react-native";
import { Colors, Typography } from "../constants/theme";
import Card from "./Card";

type StatCardProps = {
  title: string;
  value: string | number;
  icon: keyof typeof Ionicons.glyphMap;
};

export default function StatCard({
  title,
  value,
  icon,
}: StatCardProps) {
  return (
    <Card>
      <Ionicons
        name={icon}
        size={24}
        color={Colors.primary}
      />

      <Text style={Typography.subtitle}>{title}</Text>
      <Text style={Typography.body}>{value}</Text>
    </Card>
  );
}