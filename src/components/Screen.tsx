import { ReactNode } from "react";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Layout } from "../constants/theme";

type ScreenProps = {
  children: ReactNode;
};

export default function Screen({ children }: ScreenProps) {
  return (
    <SafeAreaView
      style={Layout.container}
      edges={["top", "left", "right"]}
    >
      <ScrollView
        style={Layout.scroll}
        contentContainerStyle={Layout.content}
        showsVerticalScrollIndicator={false}
        decelerationRate="fast"
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}