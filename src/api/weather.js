export async function getWeather() {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=Chennai&units=metric&appid=bc2a24ffe299f2af5c21948144930a7b`
  );
  return res.json();
}