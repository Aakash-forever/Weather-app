export default function DailyForecast({ daily }) {
  if (!daily || daily.length === 0) return null;

  return (
    <div
      className="rounded-3xl p-6 neu"
      style={{ background: "var(--surface)" }}
    >
      <h3 className="text-xl font-bold mb-4">5 Days Forecast</h3>

      <ul className="space-y-3 text-sm">
        {daily.slice(0, 5).map((day, i) => (
          <li key={i} className="flex justify-between">
            🌤 {day.maxTemp}°C
            <span>
              {new Date(day.date).toLocaleDateString(undefined, {
                weekday: "long",
                day: "numeric",
                month: "short",
              })}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
