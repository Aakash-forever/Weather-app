"use client";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {

  return (
    <button
      className="
        flex items-center gap-2
        px-4 py-2 rounded-full
        bg-[#f0f0f0] 
        neu
        text-gray-700
      "
    >
      {(
        <>
          <Sun size={18} />
          <span className="text-sm font-medium">Light</span>
        </>
      )}
    </button>
  );
}
