import { useEffect, useState } from "react";
import { getWeather } from "./api/weather";
import { getSpotifyData } from "./api/spotify";
import MoodChart from "./compenents/MoodChart";
import WeatherCard from "./compenents/WeatherCard";
import SpotifyCard from "./compenents/SpotifyCard";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [spotify, setSpotify] = useState({ tracks: [], mood: "0.00" });

  useEffect(() => {
    async function load() {
      const w = await getWeather();
      setWeather(w);

      const s = await getSpotifyData();
      setSpotify(s);
    }
    load();
  }, []);

  return (
    <div className="container">
      <h1>🎵 Spotify Mood vs 🌦 Weather</h1>
      <p className="subtitle">
        Exploring how weather conditions influence music preferences
      </p>

      <div className="grid">
        <WeatherCard weather={weather} />
        <SpotifyCard tracks={spotify.tracks} mood={spotify.mood} />
      </div>

      <MoodChart
        temperature={weather?.main?.temp || 0}
        valence={spotify.mood}
      />
    </div>
  );
}

export default App;
