
import { StyleSheet } from "react-native";

export const Colors = {
  background: "#202024",
  backgroundSecondary: "#121214",

  primary: "#ffffff",

  text: "#FFFFFF",
  textSecondary: "#A0A0A0",

  border: "#393A3F",

  // Staff Colours
  trialModerator: "#43B581",
  moderator: "#FAA61A",
  seniorModerator: "#ED4245",
  administrator: "#5865F2",
  seniorAdministrator: "#FF0000",
  headOfStaff: "#FF0000",
  juniorDeveloper: "#43B581",
  developer: "#5865F2",
  owner: "#FF0000",

  success: "#43B581",
  warning: "#FAA61A",
  error: "#ED4245",
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const FontSize = {
  caption: 12,
  small: 14,
  body: 16,
  subtitle: 18,
  title: 24,
  heading: 32,
};

export const FontFamily = {
    regular: "Inter_400Regular",
    medium: "Inter_500Medium",
    semiBold: "Inter_600SemiBold",
    bold: "Inter_700Bold",
};

export const Typography = StyleSheet.create({
  heading: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.heading,
    color: Colors.text,
  },

  title: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.title,
    color: Colors.text,
  },

  subtitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.subtitle,
    color: Colors.text,
  },

  body: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.body,
    color: Colors.text,
  },

  secondary: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.body,
    color: Colors.textSecondary,
  },

  caption: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.caption,
    color: Colors.textSecondary,
  },

  button: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.body,
    color: Colors.text,
  },
});

export const Radius = {
  sm: 6,
  md: 12,
  lg: 16,
  xl: 24,
};

export const Layout = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: Spacing.md,
    gap: Spacing.md,
  },

  row: {
    flexDirection: "row",
    gap: Spacing.md,
  },

  column: {
    flex: 1,
  },

  center: {
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    backgroundColor: Colors.backgroundSecondary,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 2,
    borderColor: Colors.border,
    gap: Spacing.sm,
  },

  content: {
    padding: Spacing.md,
    gap: Spacing.md,
    flexGrow: 1,
  },
});