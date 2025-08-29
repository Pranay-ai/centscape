import AsyncStorage from "@react-native-async-storage/async-storage";
import { normalizeUrl } from "../utils/normalize";

export type WishlistItem = {
  id: string;
  title: string;
  url: string;
  normalizedUrl: string;
  price?: string;
  image?: string;
  siteName?: string;
  createdAt: string;
};

const STORAGE_KEY = "wishlist:v3"; // versioned key

// Load wishlist, migrate from v1 if needed
export async function loadWishlist(): Promise<WishlistItem[]> {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  if (!data) return [];

  let items: WishlistItem[] = JSON.parse(data);

  // Migration v1 → v2
  items = items.map((item) => {
    if (!item.normalizedUrl) {
      return {
        ...item,
        normalizedUrl: normalizeUrl(item.url),
      };
    }
    return item;
  });

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  return items;
}

// Save wishlist
export async function saveWishlist(items: WishlistItem[]) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}
