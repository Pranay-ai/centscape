export function normalizeUrl(raw: string): string {
  try {
    const u = new URL(raw);
    u.hash = "";
    u.searchParams.forEach((_, key) => {
      if (key.toLowerCase().startsWith("utm_")) {
        u.searchParams.delete(key);
      }
    });
    return u.toString().toLowerCase();
  } catch {
    return raw;
  }
}
