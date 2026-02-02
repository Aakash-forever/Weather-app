import {
  Sun,
  Moon,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudFog,
  CloudLightning,
} from "lucide-react";

/**
 * Returns icon + label based on weather code & day/night
 */
export function getWeatherIcon(weatherCode, isDay) {
  // Clear
  if (weatherCode === 0) {
    return {
      icon: isDay ? Sun : Moon,
      label: "Clear",
    };
  }

  // Clouds
  if (weatherCode >= 1 && weatherCode <= 3) {
    return {
      icon: Cloud,
      label: "Cloudy",
    };
  }

  // Fog
  if (weatherCode === 45 || weatherCode === 48) {
    return {
      icon: CloudFog,
      label: "Fog",
    };
  }

  // Rain
  if (weatherCode >= 51 && weatherCode <= 67) {
    return {
      icon: CloudRain,
      label: "Rain",
    };
  }

  // Snow
  if (weatherCode >= 71 && weatherCode <= 77) {
    return {
      icon: CloudSnow,
      label: "Snow",
    };
  }

  // Thunderstorm
  if (weatherCode >= 95) {
    return {
      icon: CloudLightning,
      label: "Thunderstorm",
    };
  }

  // Fallback
  return {
    icon: Cloud,
    label: "Weather",
  };
}
