
import { StyleSheet, Text } from "react-native";
import Screen from "../components/Screen";

export default function Dashboard() {
  return (
    <Screen>
      <Text style={styles.title}>Notifications</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101010",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
  },
});
