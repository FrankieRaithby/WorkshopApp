
import {
    StyleSheet,
    Switch,
    Text,
    View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import {
    Colors,
    FontSize,
    Spacing,
} from "../constants/theme";

type Props = {
  title: string;
  description?: string;
  icon: keyof typeof Ionicons.glyphMap;
  value: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
};

export default function SettingsRow({
  title,
  description,
  icon,
  value,
  onChange,
  disabled = false,
}: Props) {
  return (
    <View style={styles.container}>
      <Ionicons
        name={icon}
        size={24}
        color={Colors.textSecondary}
      />

      <View style={styles.content}>
        <Text style={styles.title}>
          {title}
        </Text>

        {description && (
          <Text style={styles.description}>
            {description}
          </Text>
        )}
      </View>

      <Switch
        value={value}
        onValueChange={onChange}
        disabled={disabled}
        accessibilityLabel={title}
        trackColor={{
          false: Colors.border,
          true: Colors.primary,
        }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    paddingVertical: Spacing.sm,
    minHeight: 48,
  },

  content: {
    flex: 1,
    gap: Spacing.xs,
  },

  title: {
    color: Colors.text,
    fontSize: FontSize.body,
    fontWeight: "500",
  },

  description: {
    color: Colors.textSecondary,
    fontSize: FontSize.caption,
  },
});
