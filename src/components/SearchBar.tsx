import { Search, MapPin, SlidersHorizontal } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

interface SearchBarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  onFiltersToggle: () => void;
}

export function SearchBar({ searchValue, onSearchChange, onFiltersToggle }: SearchBarProps) {
  return (
    <div className="flex items-center gap-3 p-4 bg-background">
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
        <Input
          placeholder="Buscar por cidade ou bairro..."
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 pr-4 bg-input-background border-border"
        />
        <MapPin className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
      </div>
      
      <Button
        variant="outline"
        size="icon"
        onClick={onFiltersToggle}
        className="shrink-0 bg-input-background border-border"
      >
        <SlidersHorizontal className="w-5 h-5" />
      </Button>
    </div>
  );
}