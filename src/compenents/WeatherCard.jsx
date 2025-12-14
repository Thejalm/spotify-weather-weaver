export default function WeatherCard({ weather }) {
  if (!weather) return null;

  return (
    <div className="card">
      <h3>🌦 Weather Details</h3>
      <p>🌡 Temperature: {weather.main.temp} °C</p>
      <p>☁ Condition: {weather.weather[0].main}</p>
      <p>💧 Humidity: {weather.main.humidity}%</p>
      <p>🌬 Wind: {weather.wind.speed} m/s</p>
    </div>
  );
}

