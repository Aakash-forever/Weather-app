"use client";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="
        inline-flex items-center gap-2
        self-start sm:self-auto
        w-auto
        px-4 py-2 rounded-full
        neu
      "
      style={{ background: "var(--surface)" }}
    >
      {isDark ? (
        <>
          <Moon size={18} />
          <span className="text-sm font-medium">Dark</span>
        </>
      ) : (
        <>
          <Sun size={18} />
          <span className="text-sm font-medium">Light</span>
        </>
      )}
    </button>
  );
}
