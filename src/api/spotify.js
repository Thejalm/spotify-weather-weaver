const TOKEN = "BQBa4V0ELopNJkjDXgEySepwA7zyI42xKDpKAkzXUyPopcpDGmBsMcWbh1omYWPQRD--1lNgawW5v8KISiMEaRgsVY2wax_yz-xSxzRPozmK1vXOQ0iKnFLxfsygqn_pB7_l0fl34sg";

export async function getSpotifyData() {
  try {
    const res = await fetch(
      "https://api.spotify.com/v1/search?q=pop&type=track&limit=5&market=IN",
      {
        headers: { Authorization: `Bearer ${TOKEN}` },
      }
    );

    // ❗ Handle HTTP errors explicitly
    if (!res.ok) {
      console.error("Spotify HTTP error:", res.status);
      return { tracks: [], mood: "0.00" };
    }

    const data = await res.json();

    // 🔒 HARD GUARD (THIS FIXES YOUR ERROR)
    if (
      !data ||
      !data.tracks ||
      !Array.isArray(data.tracks.items)
    ) {
      console.error("Unexpected Spotify response:", data);
      return { tracks: [], mood: "0.00" };
    }

    const tracks = data.tracks.items.map((t) => ({
      name: t.name,
      artist: t.artists?.[0]?.name || "Unknown",
      popularity: typeof t.popularity === "number" ? t.popularity : 0,
    }));

    if (tracks.length === 0) {
      return { tracks: [], mood: "0.00" };
    }

    const avgPopularity =
      tracks.reduce((sum, t) => sum + t.popularity, 0) / tracks.length;

    return {
      tracks,
      mood: (avgPopularity / 100).toFixed(2),
    };
  } catch (error) {
    console.error("Spotify API crashed:", error);
    return { tracks: [], mood: "0.00" };
  }
}