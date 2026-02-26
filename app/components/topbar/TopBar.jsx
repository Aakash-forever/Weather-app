import ThemeToggle from "./ThemeToggle";
import SearchBar from "./SearchBar";

export default function TopBar({ onSearch }) {
  return (
    <div
      className="
        flex w-full flex-col gap-4
        sm:flex-row sm:items-center sm:justify-between sm:gap-6
        mb-10
      "
    >
      <ThemeToggle />
      <SearchBar onSearch={onSearch} />
    </div>
  );
}
