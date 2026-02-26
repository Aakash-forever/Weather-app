import DailyForecast from "./DailyForecast";
import HourlyForecast from "./HourlyForecast";

export default function ForecastSection({ daily, hourly }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8 mt-8">
      <DailyForecast daily={daily} />
      <HourlyForecast hourly={hourly} />
    </div>
  );
}
