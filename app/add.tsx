import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { v4 as uuidv4 } from "uuid";
import { loadWishlist, saveWishlist, WishlistItem } from "./storage/wishlistStorage";
import { normalizeUrl } from "./utils/normalize";
import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

// 🔥 Fake Preview Wrapper
async function fakePreviewAPI(url: string) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        title: "Sample Product Title",
        image: "https://placehold.co/200x200?text=IMG",
        price: "99.99",
        siteName: new URL(url).hostname,
        sourceUrl: url,
      });
    }, 1000);
  });
}

export default function AddItemScreen() {
  const { url } = useLocalSearchParams<{ url?: string }>();
  const [input, setInput] = useState(url || "");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSave() {
    if (!input) {
      Alert.alert("Error", "Please enter a URL");
      return;
    }

    try {
      setLoading(true);

      const wishlist = await loadWishlist();
      const normalizedUrl = normalizeUrl(input);

      if (wishlist.some((item) => item.normalizedUrl === normalizedUrl)) {
        setLoading(false);
        Alert.alert("Duplicate", "This item is already in your wishlist");
        return;
      }

      // Use Fake API wrapper
      const data: any = await fakePreviewAPI(input);

      const newItem: WishlistItem = {
        id: uuidv4(),
        title: data.title,
        url: input,
        normalizedUrl,
        price: data.price,
        image: data.image,
        siteName: data.siteName,
        createdAt: new Date().toISOString(),
      };

      const updated = [...wishlist, newItem];
      await saveWishlist(updated);

      setLoading(false);
      Alert.alert("Success", "Item added to wishlist");
      router.replace("/");
    } catch (err: any) {
      setLoading(false);
      Alert.alert("Error", err.message);
    }
  }

  return (

    <SafeAreaView style={{ flex: 1, backgroundColor: "#D8F5C5" }}>

        <Stack.Screen options={{ headerShown: false }} />

    <View style={styles.container}>
      <Text style={styles.header}>Add to Wishlist</Text>

      <TextInput
        placeholder="Paste product URL"
        value={input}
        onChangeText={setInput}
        style={styles.input}
        autoCapitalize="none"
        autoCorrect={false}
      />

      <TouchableOpacity
        style={[styles.button, loading && { backgroundColor: "#aaa" }]}
        onPress={handleSave}
        disabled={loading}
        accessibilityLabel="Save this product to wishlist"
      >
        <Text style={styles.buttonText}>{loading ? "Saving..." : "Save Item"}</Text>
      </TouchableOpacity>
    </View>
    </SafeAreaView>
    

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#D8F5C5",
    padding: 20,
  },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    color: "black",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
    backgroundColor: "white",
  },
  button: {
    backgroundColor: "black",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});