import "react-native-get-random-values";
import { Stack } from "expo-router";


export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#d8f5d2" }, // light green, matches Figma
        headerTintColor: "#000",
        headerTitleStyle: { fontWeight: "bold" },
      }}
    />
  );
}