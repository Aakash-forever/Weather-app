import { getWeatherIcon } from "@/app/lib/WeatherIcons";

export default function HourlyForecast({ hourly }) {
  if (!hourly || hourly.length === 0) return null;

  const now = new Date();
  const startIndex =
    hourly.findIndex((hour) => new Date(hour.time) >= now) || 0;
  const visible = hourly.slice(startIndex, startIndex + 8);

  return (
    <div
      className="lg:col-span-2 rounded-3xl p-6 neu"
      style={{ background: "var(--surface)" }}
    >
      <h3 className="text-xl font-bold mb-4">Hourly Forecast</h3>

      <div className="flex gap-4 overflow-x-auto hide-scrollbar">
        {visible.map((hour, i) => {
          const { icon: Icon } = getWeatherIcon(
            hour.weatherCode ?? 1,
            true
          );

          return (
            <div
              key={i}
              className="min-w-[120px] rounded-2xl p-4 neu-sm flex flex-col items-center"
              style={{ background: "var(--surface-muted)" }}
            >
              <p className="font-semibold">
                {hour.time.slice(11, 16)}
              </p>

              <Icon size={28} className="my-2 float-soft" />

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
