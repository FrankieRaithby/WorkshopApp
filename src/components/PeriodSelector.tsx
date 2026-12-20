import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import {
    Colors,
    FontSize,
    Radius,
    Spacing,
} from "../constants/theme";

import { LeaderboardPeriod } from "../types/leaderboard";

type Props = {
  selected: LeaderboardPeriod;
  onChange: (period: LeaderboardPeriod) => void;
};

const periods: LeaderboardPeriod[] = [
  "weekly",
  "monthly",
  "lifetime",
];

export default function PeriodSelector({
  selected,
  onChange,
}: Props) {
  return (
    <View style={styles.container}>
      {periods.map((period) => (
        <TouchableOpacity
          key={period}
          accessibilityRole="button"
          accessibilityState={{
            selected: selected === period,
          }}
          style={[
            styles.button,
            selected === period && styles.active,
          ]}
          onPress={() => onChange(period)}
        >
          <Text
            style={[
              styles.text,
              selected === period && styles.activeText,
            ]}
          >
            {period.charAt(0).toUpperCase() +
              period.slice(1)}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: Colors.surfaceSecondary,
    borderRadius: Radius.md,
    padding: Spacing.xs,
  },

  button: {
    flex: 1,
    minHeight: 44,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: Radius.sm,
  },

  active: {
    backgroundColor: Colors.primary,
  },

  text: {
    color: Colors.textSecondary,
    fontSize: FontSize.small,
  },

  activeText: {
    color: Colors.text,
    fontWeight: "600",
  },
});