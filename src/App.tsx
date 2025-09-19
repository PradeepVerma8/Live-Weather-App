import React, { useState, useEffect } from 'react';
import { SearchBox } from './components/SearchBox';
import { WeatherCard } from './components/WeatherCard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { useWeather } from './hooks/useWeather';
import { Cloud } from 'lucide-react';

function App() {
  const { weather, loading, error, searchWeather, clearError } = useWeather();
  const [unit, setUnit] = useState<'celsius' | 'fahrenheit'>('celsius');

  const toggleUnit = () => {
    setUnit(prev => prev === 'celsius' ? 'fahrenheit' : 'celsius');
  };

  const handleSearch = (city: string) => {
    clearError();
    searchWeather(city);
  };

  const handleRetry = () => {
    if (weather) {
      searchWeather(weather.name);
    }
  };

  // Initial load with a default city
  useEffect(() => {
    searchWeather('Mumbai');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-purple-600">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Cloud className="text-white" size={40} />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Weather Search
            </h1>
          </div>
          <p className="text-white/80 text-lg">
            Get current weather information for any city worldwide
          </p>
        </div>

        {/* Search Box */}
        <SearchBox onSearch={handleSearch} loading={loading} />

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          {loading && <LoadingSpinner />}
          
          {error && !loading && (
            <ErrorMessage 
              message={error} 
              onRetry={weather ? handleRetry : undefined}
            />
          )}
          
          {weather && !loading && !error && (
            <WeatherCard 
              weather={weather} 
              unit={unit}
              onUnitToggle={toggleUnit}
            />
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-white/60">
          <p className="text-sm">
            Built with React & TypeScript • Weather data simulation for demo
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;