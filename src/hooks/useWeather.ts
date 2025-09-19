import { useState } from 'react';
import { WeatherData } from '../types/weather';
import { WeatherService } from '../services/weatherService';

export const useWeather = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);

  const searchWeather = async (city: string) => {
    setLoading(true);
    setError(null);

    try {
      const weatherData = await WeatherService.getCurrentWeather(city);
      setWeather(weatherData);
      
      // Update search history
      setSearchHistory(prev => {
        const newHistory = [city, ...prev.filter(c => c.toLowerCase() !== city.toLowerCase())];
        return newHistory.slice(0, 5); // Keep only last 5 searches
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const clearError = () => setError(null);

  return {
    weather,
    loading,
    error,
    searchHistory,
    searchWeather,
    clearError,
  };
};