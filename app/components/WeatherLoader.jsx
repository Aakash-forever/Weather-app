export default function WeatherLoader() {
  return (
    <div className="space-y-8 animate-pulse mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="h-48 rounded-3xl bg-[#f0f0f0] neu" />
        <div className="lg:col-span-2 h-48 rounded-3xl bg-[#f0f0f0] neu" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="h-56 rounded-3xl bg-[#f0f0f0] neu" />
        <div className="lg:col-span-2 h-56 rounded-3xl bg-[#f0f0f0] neu" />
      </div>
    </div>
  );
}
