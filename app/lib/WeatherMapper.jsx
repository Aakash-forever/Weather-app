export function mapWeatherData(apiData) {
  return {
    current: {
      temperature: apiData.current_weather.temperature,
      windSpeed: apiData.current_weather.windspeed,
      isDay: apiData.current_weather.is_day,
      weatherCode: apiData.current_weather.weathercode,
    },

    hourly: apiData.hourly.time.map((time, index) => ({
      time,
      temperature: apiData.hourly.temperature_2m[index],
      windSpeed: apiData.hourly.wind_speed_10m[index],
      weatherCode: apiData.hourly.weathercode?.[index],
    })),

    daily: apiData.daily.time.map((date, index) => ({
      date,
      maxTemp: apiData.daily.temperature_2m_max[index],
      minTemp: apiData.daily.temperature_2m_min[index],
    })),
  };
}
