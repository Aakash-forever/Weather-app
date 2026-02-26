export default function WeatherDetailsCard({ current }) {
  if (!current) return null;

  const scenePresets = {
    clearDay: {
      primary: "☀️",
      secondary: null,
      bg: "linear-gradient(135deg, #6dd5ed, #f6d365)",
      primaryClass: "spin-slow",
    },
    clearNight: {
      primary: "🌙",
      secondary: "✨",
      bg: "linear-gradient(135deg, #0f172a, #1e293b)",
      primaryClass: "bob-soft",
      secondaryClass: "twinkle-soft",
    },
    cloudy: {
      primary: "☁️",
      secondary: "☁️",
      bg: "linear-gradient(135deg, #d7d2cc, #304352)",
      primaryClass: "drift-soft",
      secondaryClass: "drift-soft delay-200",
    },
    rain: {
      primary: "🌧️",
      secondary: "💧",
      bg: "linear-gradient(135deg, #2c3e50, #4ca1af)",
      primaryClass: "bob-soft",
      secondaryClass: "fall-soft",
    },
    snow: {
      primary: "❄️",
      secondary: "☁️",
      bg: "linear-gradient(135deg, #83a4d4, #b6fbff)",
      primaryClass: "twinkle-soft",
      secondaryClass: "drift-soft",
    },
    thunder: {
      primary: "⛈️",
      secondary: "⚡",
      bg: "linear-gradient(135deg, #141e30, #243b55)",
      primaryClass: "bob-soft",
      secondaryClass: "pulse-soft",
    },
    fog: {
      primary: "🌫️",
      secondary: null,
      bg: "linear-gradient(135deg, #abbaab, #ffffff)",
      primaryClass: "drift-soft",
    },
    default: {
      primary: "🌤️",
      secondary: "☁️",
      bg: "linear-gradient(135deg, #89f7fe, #66a6ff)",
      primaryClass: "bob-soft",
      secondaryClass: "drift-soft",
    },
  };

  const pickPreset = (code, isDay) => {
    if (code === 0) return isDay ? "clearDay" : "clearNight";
    if (code >= 1 && code <= 3) return "cloudy";
    if (code === 45 || code === 48) return "fog";
    if (code >= 51 && code <= 67) return "rain";
    if (code >= 71 && code <= 77) return "snow";
    if (code >= 95) return "thunder";
    return "default";
  };

  const presetKey = pickPreset(current.weatherCode, current.isDay);
  const preset = scenePresets[presetKey] || scenePresets.default;

  return (
    <div
      className="
        lg:col-span-2 rounded-3xl
        p-6 sm:p-8
        neu relative overflow-hidden
        grid grid-cols-1 md:grid-cols-2 gap-6
      "
      style={{
        background: "var(--surface)",
        color: "var(--foreground)",
      }}
    >
      <div className="relative z-10 flex flex-col justify-center">
        <div
          className="backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg w-fit"
          style={{
            background:
              "color-mix(in srgb, var(--background) 70%, transparent)",
          }}
        >
          <div className="text-5xl sm:text-6xl font-bold">
            <span className="pulse-soft">{current.temperature}°C</span>
          </div>
          <p className="text-sm mt-2">Wind: {current.windSpeed} km/h</p>
        </div>
      </div>

      <div className="relative min-h-[180px] flex items-center justify-center">
        <span
          className={`anim-emoji text-8xl opacity-60 ${preset.primaryClass}`}
          style={{ position: "relative" }}
        >
          {preset.primary}
        </span>
        {preset.secondary && (
          <span
            className={`anim-emoji text-6xl opacity-50 ${preset.secondaryClass || ""}`}
            style={{ position: "absolute", right: "18%", top: "18%" }}
          >
            {preset.secondary}
          </span>
        )}
      </div>
    </div>
  );
}
