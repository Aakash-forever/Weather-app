export default function WeatherUI() {
 return (
  <main
  className="
    min-h-screen w-full p-8 text-gray-800
bg-[#e6e3de]
    shadow-[inset_0_0_120px_rgba(0,0,0,0.08)]
  "
>


      {/* Top Bar */}
      <div className="flex items-center justify-between gap-6 mb-10">
        
        <div className="flex items-center gap-3 neu bg-[#f0f0f0] rounded-full px-4 py-2">
          <div className="w-12 h-6 bg-gray-300 rounded-full relative">
            <div className="w-5 h-5 bg-gray-700 rounded-full absolute left-1 top-0.5" />
          </div>
          <span className="text-sm font-semibold">Light Mode</span>
        </div>

        <input
          type="text"
          placeholder="Search for your preferred city..."
          className="
            flex-1 max-w-xl px-6 py-3 rounded-full outline-none
            bg-[#f0f0f0] neu placeholder:text-gray-500
          "
        />

        <button className="neu bg-[#e6ffe6] rounded-full px-6 py-3 font-semibold">
          📍 Current Location
        </button>
      </div>

      {/*  Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="bg-[#f5f5f5] rounded-3xl p-8 neu">
          <h2 className="text-3xl font-bold mb-6">Athens</h2>
          <div className="text-6xl font-bold mb-2">09:03</div>
          <p className="text-gray-500">Thursday, 31 Aug</p>
        </div>

        <div className="lg:col-span-2 bg-[#f5f5f5] rounded-3xl p-8 neu flex justify-between">
          
          <div>
            <div className="text-6xl font-bold">24°C</div>
            <p className="text-gray-500 mb-6">Feels like: 22°C</p>

            <div className="space-y-2 text-sm">
              <p>🌅 Sunrise: 06:37 AM</p>
              <p>🌇 Sunset: 20:37 PM</p>
            </div>
          </div>

          <div className="flex gap-10">
            <div className="flex flex-col items-center">
              <div className="text-6xl">☀️</div>
              <p className="mt-2 font-semibold">Sunny</p>
            </div>

            <div className="grid grid-cols-2 gap-6 text-sm">
              <div>💧 41%<br />Humidity</div>
              <div>🌬 2km/h<br />Wind</div>
              <div>📈 997hPa<br />Pressure</div>
              <div>☀️ UV 8</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        
        <div className="bg-[#f5f5f5] rounded-3xl p-6 neu">
          <h3 className="text-xl font-bold mb-4">5 Days Forecast</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between">🌤 20°C <span>Friday, 1 Sep</span></li>
            <li className="flex justify-between">⛅ 22°C <span>Saturday, 2 Sep</span></li>
            <li className="flex justify-between">☀️ 27°C <span>Sunday, 3 Sep</span></li>
            <li className="flex justify-between">🌦 18°C <span>Monday, 4 Sep</span></li>
            <li className="flex justify-between">🌧 16°C <span>Tuesday, 5 Sep</span></li>
          </ul>
        </div>

        <div className="lg:col-span-2 bg-[#f5f5f5] rounded-3xl p-6 neu">
          <h3 className="text-xl font-bold mb-4">Hourly Forecast</h3>

          <div className="flex gap-4 overflow-x-auto">
            {["12:00", "15:00", "18:00", "21:00", "00:00"].map((time, i) => (
              <div
                key={i}
                className="min-w-[120px] bg-[#f2f2f2] rounded-2xl p-4 neu-sm flex flex-col items-center"
              >
                <p className="font-semibold">{time}</p>
                <div className="text-3xl my-2">☀️</div>
                <p>{i === 4 ? "22°C" : "27°C"}</p>
                <p className="text-sm text-gray-500 mt-2">⬆ 3km/h</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
