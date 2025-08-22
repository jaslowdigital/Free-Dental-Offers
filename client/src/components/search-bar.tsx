import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";

interface SearchBarProps {
  onSearch: (query: string, location: string) => void;
  className?: string;
}

export default function SearchBar({ onSearch, className = "" }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query, location);
  };

  return (
    <div className={`max-w-4xl mx-auto bg-white rounded-lg p-2 shadow-lg ${className}`} data-testid="search-bar">
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col md:flex-row gap-2">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Search for dental offers..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="px-4 py-3 text-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-dental-blue border-0"
              data-testid="input-search-query"
            />
          </div>
          <div className="flex-1">
            <Input
              type="text"
              placeholder="City, State or ZIP..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="px-4 py-3 text-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-dental-blue border-0"
              data-testid="input-search-location"
            />
          </div>
          <Button 
            type="submit"
            className="bg-savings-orange hover:bg-savings-orange-dark text-white px-8 py-3 rounded-md font-semibold transition-colors"
            data-testid="button-search"
          >
            <Search size={20} className="mr-2" />
            Find Offers
          </Button>
        </div>
      </form>
    </div>
  );
}
