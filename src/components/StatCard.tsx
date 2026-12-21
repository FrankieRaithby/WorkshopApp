import { Ionicons } from "@expo/vector-icons";

import {
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  Colors,
  FontSize,
  Radius,
  Spacing,
} from "../constants/theme";

type Props = {
  title: string;
  value: string | number;
  icon: keyof typeof Ionicons.glyphMap;
  color?: string;
};

export default function StatCard({
  title,
  value,
  icon,
  color = Colors.text,
}: Props) {
  return (
    <View
      style={styles.container}
      accessible
      accessibilityLabel={`${title}: ${value}`}
    >
      <Ionicons
        name={icon}
        size={24}
        color={color}
      />

      <Text style={[styles.value, { color }]}>
        {typeof value === "number"
          ? value.toLocaleString()
          : value}
      </Text>

      <Text style={styles.title}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minWidth: 0,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radius.md,
    padding: Spacing.md,
    gap: Spacing.sm,
  },

  value: {
    fontSize: FontSize.heading,
    fontWeight: "700",
  },

  title: {
    color: Colors.textSecondary,
    fontSize: FontSize.small,
  },
});