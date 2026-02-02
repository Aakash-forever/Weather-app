"use client";

import { useEffect, useState } from "react";
import { getCoordinates, fetchWeather } from "./lib/WeatherApi";
import { mapWeatherData } from "./lib/WeatherMapper";
import TopBar from "./components/topbar/TopBar";
import MainWeather from "./components/main/MainWeather";
import ForecastSection from "./components/forecast/ForecastSection";
import WeatherLoader from "./components/WeatherLoader";

export default function WeatherUI() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("Delhi");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function loadWeather(searchCity) {
    try {
      setLoading(true);
      setError(null);

      const { lat, lon } = await getCoordinates(searchCity);
      const apiData = await fetchWeather(lat, lon);
      const mapped = mapWeatherData(apiData);

      setWeather(mapped);
      setCity(searchCity);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadWeather(city);
  }, [city]);

  return  (
<main
  className="
    min-h-screen w-full p-8
    bg-[#e6e3de] 
    text-gray-800 
    shadow-[inset_0_0_120px_rgba(0,0,0,0.08)]
  "
>
      <TopBar onSearch={loadWeather} />

      {loading && <WeatherLoader />}

      {!loading && error && (
        <p className="text-red-500 mt-6">{error}</p>
      )}

      {!loading && weather && (
        <>
          <MainWeather city={city} current={weather.current} />
          <ForecastSection
            hourly={weather.hourly}
            daily={weather.daily}
          />
        </>
      )}
    </main>
  );
}
