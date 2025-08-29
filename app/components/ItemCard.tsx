import { View, Text, Image, StyleSheet } from "react-native";
import { WishlistItem } from "../storage/wishlistStorage";

export default function ItemCard({ item }: { item: WishlistItem }) {
  return (
    <View style={styles.card}>
      {/* Left: Product image */}
      <Image
        source={
          item.image && /^https?:\/\//.test(item.image)
            ? { uri: item.image }
            : require("../assets/images/placeholder.jpeg")
        }
        style={styles.image}
      />

      {/* Middle: Text content */}
      <View style={styles.info}>
        <Text style={styles.brand}>{item.title || "Untitled"}</Text>
        <Text style={styles.subtitle}>
          {item.siteName ||
            (item.url && /^https?:\/\//.test(item.url)
              ? new URL(item.url).hostname
              : "Unknown")}
        </Text>
      </View>

      {/* Right: Price */}
      <Text style={styles.price}>
        {item.price && item.price !== "N/A" ? `$${item.price}` : "N/A"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between", // price floats right
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: "#eee",
  },
  info: {
    flex: 1, // take up remaining space
  },
  brand: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 13,
    color: "#666",
  },
  price: {
    fontSize: 15,
    fontWeight: "600",
  },
});