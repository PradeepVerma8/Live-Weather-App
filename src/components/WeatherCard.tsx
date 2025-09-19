import React from 'react';
import { WeatherData } from '../types/weather';
import { WeatherIcon, getWeatherEmoji } from './WeatherIcon';
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Eye, 
  Gauge,
  MapPin 
} from 'lucide-react';

interface WeatherCardProps {
  weather: WeatherData;
  unit: 'celsius' | 'fahrenheit';
  onUnitToggle: () => void;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ 
  weather, 
  unit, 
  onUnitToggle 
}) => {
  const convertTemp = (temp: number) => {
    if (unit === 'fahrenheit') {
      return Math.round((temp * 9/5) + 32);
    }
    return temp;
  };

  const getBackgroundGradient = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'clear':
        return 'from-orange-400 via-yellow-400 to-yellow-500';
      case 'clouds':
        return 'from-gray-400 via-gray-500 to-gray-600';
      case 'rain':
      case 'drizzle':
        return 'from-blue-400 via-blue-500 to-blue-600';
      case 'thunderstorm':
        return 'from-purple-500 via-purple-600 to-indigo-700';
      case 'snow':
        return 'from-blue-100 via-blue-200 to-blue-300';
      default:
        return 'from-blue-400 via-blue-500 to-purple-600';
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className={`bg-gradient-to-br ${getBackgroundGradient(weather.condition)} p-6 rounded-2xl shadow-xl text-white mb-6`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <MapPin size={20} />
            <h2 className="text-2xl font-bold">{weather.name}</h2>
            <span className="text-lg opacity-80">{weather.country}</span>
          </div>
          <div className="text-4xl">{getWeatherEmoji(weather.condition)}</div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <WeatherIcon condition={weather.condition} size={80} className="text-white" />
            <div>
              <div className="flex items-baseline space-x-2">
                <span className="text-5xl font-bold">{convertTemp(weather.temperature)}</span>
                <button
                  onClick={onUnitToggle}
                  className="text-2xl opacity-80 hover:opacity-100 transition-opacity"
                >
                  °{unit === 'celsius' ? 'C' : 'F'}
                </button>
              </div>
              <p className="text-xl capitalize opacity-90">{weather.description}</p>
              <p className="text-sm opacity-75">
                Feels like {convertTemp(weather.feelsLike)}°{unit === 'celsius' ? 'C' : 'F'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200">
          <div className="flex items-center space-x-2 mb-2">
            <Droplets className="text-blue-500" size={20} />
            <span className="text-sm font-medium text-gray-600">Humidity</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{weather.humidity}%</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200">
          <div className="flex items-center space-x-2 mb-2">
            <Wind className="text-green-500" size={20} />
            <span className="text-sm font-medium text-gray-600">Wind Speed</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{weather.windSpeed} m/s</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200">
          <div className="flex items-center space-x-2 mb-2">
            <Gauge className="text-purple-500" size={20} />
            <span className="text-sm font-medium text-gray-600">Pressure</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{weather.pressure} hPa</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200">
          <div className="flex items-center space-x-2 mb-2">
            <Eye className="text-indigo-500" size={20} />
            <span className="text-sm font-medium text-gray-600">Visibility</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{weather.visibility} km</p>
        </div>
      </div>
    </div>
  );
};