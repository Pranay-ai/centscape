import { useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import { WishlistItem, loadWishlist } from "./storage/wishlistStorage";
import ItemCard from "./components/ItemCard";
import { Stack } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DashboardScreen() {
  const router = useRouter();
  const [items, setItems] = useState<WishlistItem[]>([]);
  const savings = 125; // fake saved amount
  const goal = 499.99; // fake goal
  const daysToGoal = 58; // fake projection

  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        const data = await loadWishlist();
        setItems(data);
      };
      fetchData();
    }, [])
  );

  return (
    <>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#D8F5C5" }}>
        {/* all your content here */}
        <Stack.Screen options={{ headerShown: false }} />
        {/* your custom UI */}
        <View style={styles.container}>
          {/* Header */}
          <Text style={styles.header}>MY DASHBOARD</Text>
          <View style={styles.backgroundBubble} />

          {/* Progress Bar */}
          <View style={styles.progressBox}>
            <Text style={styles.progressText}>You have saved ${savings}</Text>
            <Text style={styles.goalText}>Goal ${goal.toFixed(2)}</Text>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${(savings / goal) * 100}%` },
                ]}
              />
            </View>
            <View style={styles.remainingTag}>
              <Text style={styles.remainingText}>
                ${(goal - savings).toFixed(2)} to go
              </Text>
            </View>
          </View>

          {/* Wishlist */}
          <Text style={styles.sectionHeader}>MY WISHLIST</Text>
          <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <ItemCard item={item} />}
            ListFooterComponent={
              <TouchableOpacity
                style={styles.addRow}
                onPress={() => router.push("/add")}
                accessibilityLabel="Add new item"
              >
                <Ionicons
                  name="add-circle"
                  size={40}
                  color="black"
                  style={{ marginRight: 12 }}
                />
                <Text style={styles.addText}>
                  Add items to your Centscape Wishlist
                </Text>
              </TouchableOpacity>            }
          />

          {/* Motivational Text */}
          <Text style={styles.motivation}>
            Keep going! According to your spending habits you will reach your
            goal of ${goal} in{" "}
            <Text style={{ fontWeight: "bold" }}>{daysToGoal} DAYS!</Text>
          </Text>

          {/* Footer Navigation */}
          <View style={styles.footer}>
            <Ionicons name="home" size={32} color="black" />
            <Ionicons name="wallet" size={32} color="black" />
            <Ionicons name="cart" size={32} color="black" />
            <Ionicons name="time" size={32} color="black" />
          </View>
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#D8F5C5",

    paddingHorizontal: 20, // ✅ give left/right margin
    paddingTop: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
    backgroundColor: "black",
    color: "white",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: "flex-start",
  },

  sectionHeader: {
    backgroundColor: "black",
    color: "white",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: "flex-start",
    fontSize: 16,
    marginBottom: 12,
    marginTop: 16,
  },
  progressBox: {
    backgroundColor: "white", // ✅ white bubble
    borderRadius: 25, // ✅ strong rounded corners
    padding: 20, // ✅ space inside
    marginBottom: 24, // ✅ space below
    shadowColor: "#000", // ✅ iOS shadow
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 4, // ✅ Android shadow
  },
  progressText: { fontSize: 16, color: "#3C9443", fontWeight: "600" },
  goalText: { fontSize: 14, color: "#666", marginTop: 4 },
  progressBar: {
    height: 10,
    backgroundColor: "#eee",
    borderRadius: 5,
    marginTop: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#3C9443",
  },
  backgroundBubble: {
    position: "absolute",
    top: -100, // move it up
    left: -50,
    width: 400, // big enough to cover top
    height: 400,
    borderRadius: 200, // makes it a circle
    backgroundColor: "white",
    opacity: 0.5, // faint, like Figma
  },
  remainingTag: {
    backgroundColor: "black",
    alignSelf: "flex-end",
    marginTop: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  remainingText: { color: "white", fontSize: 12 },

  addRow: { flexDirection: "row", alignItems: "center", marginTop: 12 },
  addText: { fontSize: 15 },

  motivation: {
    marginTop: 30, // give more space above, not stuck at bottom
    marginBottom: 40, // so it doesn't clash with nav bar
    fontSize: 22, // bigger text
    textAlign: "center",
    lineHeight: 24,
    fontFamily: "monospace", // improves readability
  },

  footer: {
  flexDirection: "row",
  justifyContent: "space-around",
  marginTop: "auto",
  paddingVertical: 16, // give breathing room
},
});
