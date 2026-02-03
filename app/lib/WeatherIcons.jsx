import {
  Sun,
  Moon,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudFog,
  CloudLightning,
} from "lucide-react";


// Returns icon component based on weather code & day/night
export function getWeatherIcon(weatherCode, isDay) {
  // Clear
  if (weatherCode === 0) {
    return {
      icon: isDay ? Sun : Moon,
    };
  }

  // Clouds
  if (weatherCode >= 1 && weatherCode <= 3) {
    return {
      icon: Cloud,
    };
  }

  // Fog
  if (weatherCode === 45 || weatherCode === 48) {
    return {
      icon: CloudFog,
    };
  }

  // Rain
  if (weatherCode >= 51 && weatherCode <= 67) {
    return {
      icon: CloudRain,
    };
  }

  // Snow
  if (weatherCode >= 71 && weatherCode <= 77) {
    return {
      icon: CloudSnow,
    };
  }

  // Thunderstorm
  if (weatherCode >= 95) {
    return {
      icon: CloudLightning,
    };
  }

  // Fallback
  return {
    icon: Cloud,
  };
}
