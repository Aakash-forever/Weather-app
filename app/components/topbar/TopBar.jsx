import ThemeToggle from "./ThemeToggle";
import SearchBar from "./SearchBar";
import LocationButton from "./LocationButton";

export default function TopBar({onSearch}) {
  return (
    <div className="flex items-center justify-between gap-6 mb-10">
      <ThemeToggle />
      <SearchBar onSearch={onSearch} />
      <LocationButton />
    </div>
  );
}
