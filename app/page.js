"use client";

import { useEffect, useState } from "react";
import { getCoordinates, fetchWeather } from "./lib/WeatherApi";
import { mapWeatherData } from "./lib/WeatherMapper";
import TopBar from "./components/topbar/TopBar";
import MainWeather from "./components/main/MainWeather";
import ForecastSection from "./components/forecast/ForecastSection";
import WeatherLoader from "./components/WeatherLoader";
import MapView from "./components/map/MapView";

export default function WeatherUI() {
  const [city, setCity] = useState("Delhi");
  const [coords, setCoords] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadWeather = async (cityName) => {
    setLoading(true);
    setError(null);

    try {
      const { lat, lon } = await getCoordinates(cityName);
      const apiData = await fetchWeather(lat, lon);

      setCity(cityName);
      setCoords({ lat, lon });
      setWeather(mapWeatherData(apiData));
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setWeather(null);
      setCoords(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWeather("Delhi");
  }, []);

  return (
    <main
      className="
        min-h-screen w-full
        p-6 sm:p-8
        shadow-[inset_0_0_120px_rgba(0,0,0,0.08)]
        transition-colors duration-200
      "
      style={{
        background: `radial-gradient(circle at 20% 20%, color-mix(in srgb, var(--surface) 40%, transparent), transparent 45%),
                     radial-gradient(circle at 80% 0%, color-mix(in srgb, var(--surface-muted) 40%, transparent), transparent 40%),
                     var(--background)`,
        color: "var(--foreground)",
      }}
    >
      <TopBar onSearch={loadWeather} />

      {loading && <WeatherLoader />}

      {!loading && error && (
        <p className="text-red-500 mt-6">{error}</p>
      )}

      {!loading && weather && (
        <>
          <MainWeather city={city} current={weather.current} />
          {coords && <MapView city={city} lat={coords.lat} lon={coords.lon} />}
          <ForecastSection hourly={weather.hourly} daily={weather.daily} />
        </>
      )}
    </main>
  );
}
