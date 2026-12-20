import { StyleSheet, Text, View } from "react-native";
import Card from "./Card";

import { Colors, FontSize } from "../constants/theme";

type Props = {
  rank: number;
  tickets: number;
};

export default function PersonalRanking({
  rank,
  tickets,
}: Props) {
  return (
    <Card>
      <Text style={styles.label}>
        Your position
      </Text>

      <View style={styles.row}>
        <Text style={styles.rank}>
          #{rank}
        </Text>

        <Text style={styles.tickets}>
          {tickets.toLocaleString()} tickets
        </Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  label: {
    color: Colors.textSecondary,
    fontSize: FontSize.small,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  rank: {
    color: Colors.primary,
    fontSize: FontSize.heading,
    fontWeight: "bold",
  },

  tickets: {
    color: Colors.text,
    fontSize: FontSize.body,
  },
});