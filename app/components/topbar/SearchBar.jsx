"use client";

import { useState } from "react";
import { Search } from "lucide-react";

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  function handleSearch() {
    if (!value.trim()) return;
    onSearch(value.trim());
    setValue("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") handleSearch();
  }

  return (
    <div
      className="
        flex w-full flex-1 max-w-3xl items-center
        neu
        rounded-full
        px-2
      "
      style={{ background: "var(--surface)" }}
    >
      <input
        type="text"
        placeholder="Search for your preferred city..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        className="
          flex-1 px-4 py-3
          bg-transparent
          outline-none
          placeholder:text-gray-500
        "
      />

      <div className="h-6 w-px bg-gray-300 mx-1 opacity-60" />

      <button
        onClick={handleSearch}
        className="
          p-2 rounded-full
          text-gray-600
          hover:text-gray-900
          hover:bg-[#e8e8e8]
          transition
        "
        aria-label="Search"
      >
        <Search size={20} strokeWidth={2} />
      </button>
    </div>
  );
}
