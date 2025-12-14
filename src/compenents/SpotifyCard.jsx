export default function SpotifyCard({ tracks, mood }) {
  const moodLabel =
    mood < 0.4 ? "🎧 Calm" : mood < 0.7 ? "🎶 Moderate" : "🔥 Energetic";

  return (
    <div className="card">
      <h3>🎵 Spotify Insights</h3>
      <p>
        Average Mood: <strong>{mood}</strong> ({moodLabel})
      </p>

      <ul>
        {tracks.map((t, i) => (
          <li key={i}>
            <strong>{t.name}</strong> – {t.artist}  
            <span style={{ opacity: 0.7 }}> (Popularity: {t.popularity})</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
