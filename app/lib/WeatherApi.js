
const WEATHER_BASE_URL = "https://api.open-meteo.com/v1/forecast";
const GEO_BASE_URL = "https://geocoding-api.open-meteo.com/v1/search";


// Get latitude & longitude from city name
 
export async function getCoordinates(city) {
  if (!city || !city.trim()) {
    throw new Error("City name is required");
  }

  const params = new URLSearchParams({
    name: city.trim(),
    count: "1",
  });

  const url = `${GEO_BASE_URL}?${params.toString()}`;
  console.log("📍 Geocoding URL:", url);

  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch location");

  const data = await res.json();

  if (!data.results || data.results.length === 0) {
    throw new Error("City not found");
  }

  const { latitude, longitude } = data.results[0];

  return { lat: latitude, lon: longitude };
}


 // Fetch weather data using lat & lon
 
export async function fetchWeather(lat, lon) {
  if (!lat || !lon) {
    throw new Error("Latitude & longitude are required");
  }

  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current_weather: "true",
    hourly: "temperature_2m,wind_speed_10m",
    daily: "temperature_2m_max,temperature_2m_min",
    forecast_days: "7",
    timezone: "auto",
  });

  const url = `${WEATHER_BASE_URL}?${params.toString()}`;
  console.log("🌦 Weather URL:", url);

  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch weather");

  return res.json();
}
