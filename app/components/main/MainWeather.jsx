import LocationTimeCard from "./LocationTimeCard";
import WeatherDetailsCard from "./WeatherDetailsCard";

export default function MainWeather({ city, current }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
      <LocationTimeCard city={city} />
      <WeatherDetailsCard current={current} />
    </div>
  );
}
