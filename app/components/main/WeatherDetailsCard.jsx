import { getWeatherIcon } from "@/app/lib/WeatherIcons";

export default function WeatherDetailsCard({ current }) {
  if (!current) return null;

  const { icon: WeatherIcon, label } = getWeatherIcon(
    current.weatherCode,
    current.isDay
  );

  return (
    <div className="lg:col-span-2 bg-[#f5f5f5] rounded-3xl p-8 neu flex justify-between">
      <div>
        <div className="text-6xl font-bold">
          {current.temperature}°C
        </div>
        <p className="text-gray-500 mb-6">
          Wind: {current.windSpeed} km/h
        </p>
      </div>

      <div className="flex gap-10">
        <div className="flex flex-col items-center">
          <WeatherIcon size={64} strokeWidth={1.5} />
          <p className="mt-2 font-semibold">{label}</p>
        </div>
      </div>
    </div>
  );
}
