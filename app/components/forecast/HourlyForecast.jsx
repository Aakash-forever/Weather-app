import { getWeatherIcon } from "@/app/lib/WeatherIcons";

export default function HourlyForecast({ hourly }) {
  if (!hourly || hourly.length === 0) return null;

  return (
    <div className="lg:col-span-2 bg-[#f5f5f5] rounded-3xl p-6 neu">
      <h3 className="text-xl font-bold mb-4">Hourly Forecast</h3>

      <div className="flex gap-4 overflow-x-auto hide-scrollbar">
        {hourly.slice(0, 8).map((hour, i) => {
          const { icon: Icon } = getWeatherIcon(
            hour.weatherCode ?? 1,
            true
          );

          return (
            <div
              key={i}
              className="min-w-[120px] bg-[#f2f2f2] rounded-2xl p-4 neu-sm flex flex-col items-center"
            >
              <p className="font-semibold">
                {hour.time.slice(11, 16)}
              </p>

              <Icon size={28} className="my-2" />

              <p>{hour.temperature}°C</p>
              <p className="text-sm text-gray-500 mt-2">
                ⬆ {hour.windSpeed} km/h
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
