export default function LocationTimeCard({ city }) {
  const now = new Date();

  return (
    <div
      className="rounded-3xl p-8 neu"
      style={{ background: "var(--surface)" }}
    >
      <h2 className="text-2xl sm:text-3xl font-bold mb-6">{city}</h2>
      <div className="text-5xl sm:text-6xl font-bold mb-2">
        {now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
      </div>
      <p className="text-gray-500">
        {now.toLocaleDateString(undefined, {
          weekday: "long",
          day: "numeric",
          month: "short",
        })}
      </p>
    </div>
  );
}
