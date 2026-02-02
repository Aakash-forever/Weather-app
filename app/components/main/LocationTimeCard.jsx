export default function LocationTimeCard({ city }) {
  const now = new Date();

  return (
    <div className="bg-[#f5f5f5] 
 rounded-3xl p-8 neu">
      <h2 className="text-3xl font-bold mb-6">{city}</h2>
      <div className="text-6xl font-bold mb-2">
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
