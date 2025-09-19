import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

interface SearchBoxProps {
  onSearch: (city: string) => void;
  loading: boolean;
}

export const SearchBox: React.FC<SearchBoxProps> = ({ onSearch, loading }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  const popularCities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad'];

  return (
    <div className="w-full max-w-md mx-auto mb-8">
      <form onSubmit={handleSubmit} className="relative mb-4">
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name..."
            className="w-full pl-10 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors duration-200 text-gray-800 bg-white/80 backdrop-blur-sm"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !city.trim()}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white p-2 rounded-lg transition-colors duration-200"
          >
            <Search size={16} />
          </button>
        </div>
      </form>

      <div className="flex flex-wrap gap-2">
        <span className="text-sm text-gray-600 mb-2 w-full">Popular cities:</span>
        {popularCities.map((popularCity) => (
          <button
            key={popularCity}
            onClick={() => onSearch(popularCity)}
            disabled={loading}
            className="px-3 py-1 text-sm bg-white/60 hover:bg-white/80 text-gray-700 rounded-full border border-gray-200 transition-all duration-200 hover:shadow-sm disabled:opacity-50"
          >
            {popularCity}
          </button>
        ))}
      </div>
    </div>
  );
};