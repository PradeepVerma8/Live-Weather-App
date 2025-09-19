import React from 'react';
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudSnow, 
  Zap, 
  CloudDrizzle,
  Eye,
  EyeOff 
} from 'lucide-react';

interface WeatherIconProps {
  condition: string;
  size?: number;
  className?: string;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ 
  condition, 
  size = 64, 
  className = "" 
}) => {
  const getWeatherIcon = () => {
    const iconProps = {
      size,
      className: `${className}`,
    };

    switch (condition.toLowerCase()) {
      case 'clear':
        return <Sun {...iconProps} className={`${iconProps.className} text-yellow-500`} />;
      case 'clouds':
        return <Cloud {...iconProps} className={`${iconProps.className} text-gray-400`} />;
      case 'rain':
        return <CloudRain {...iconProps} className={`${iconProps.className} text-blue-500`} />;
      case 'drizzle':
        return <CloudDrizzle {...iconProps} className={`${iconProps.className} text-blue-400`} />;
      case 'thunderstorm':
        return <Zap {...iconProps} className={`${iconProps.className} text-purple-500`} />;
      case 'snow':
        return <CloudSnow {...iconProps} className={`${iconProps.className} text-blue-200`} />;
      default:
        return <Sun {...iconProps} className={`${iconProps.className} text-yellow-500`} />;
    }
  };

  return (
    <div className="flex items-center justify-center">
      {getWeatherIcon()}
    </div>
  );
};

export const getWeatherEmoji = (condition: string): string => {
  switch (condition.toLowerCase()) {
    case 'clear':
      return '☀️';
    case 'clouds':
      return '☁️';
    case 'rain':
      return '🌧️';
    case 'drizzle':
      return '🌦️';
    case 'thunderstorm':
      return '⛈️';
    case 'snow':
      return '🌨️';
    default:
      return '☀️';
  }
};