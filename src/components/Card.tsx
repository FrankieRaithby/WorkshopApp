
import { ReactNode } from "react";
import { View } from "react-native";
import { Layout } from "../constants/theme";

type CardProps = {
  children: ReactNode;
};

export default function Card({ children }: CardProps) {
  return (
    <View style={Layout.card}>
      {children}
    </View>
  );
}