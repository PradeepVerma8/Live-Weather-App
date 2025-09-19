import { WeatherData, WeatherResponse } from '../types/weather';

const API_KEY = 'demo_key'; // In production, use environment variable
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export class WeatherService {
  static async getCurrentWeather(city: string): Promise<WeatherData> {
    try {
      // For demo purposes, we'll simulate API responses
      // In production, uncomment the actual API call below
      /*
      const response = await fetch(
        `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error('City not found');
      }
      
      const data: WeatherResponse = await response.json();
      */

      // Demo data simulation
      await new Promise(resolve => setTimeout(resolve, 800)); // Simulate network delay
      
      if (city.toLowerCase().includes('xyz') || city.toLowerCase().includes('invalid')) {
        throw new Error('City not found');
      }

      const demoData: WeatherResponse = {
        name: city,
        sys: { country: 'IN' },
        main: {
          temp: Math.floor(Math.random() * 25) + 15,
          feels_like: Math.floor(Math.random() * 25) + 15,
          humidity: Math.floor(Math.random() * 40) + 40,
          pressure: Math.floor(Math.random() * 100) + 1000,
        },
        weather: [
          {
            main: ['Clear', 'Clouds', 'Rain', 'Thunderstorm'][Math.floor(Math.random() * 4)],
            description: ['clear sky', 'few clouds', 'light rain', 'thunderstorm'][Math.floor(Math.random() * 4)],
            icon: ['01d', '02d', '10d', '11d'][Math.floor(Math.random() * 4)],
          }
        ],
        wind: {
          speed: Math.floor(Math.random() * 10) + 2,
        },
        visibility: Math.floor(Math.random() * 5000) + 5000,
      };

      return this.transformWeatherData(demoData);
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'Failed to fetch weather data');
    }
  }

  private static transformWeatherData(data: WeatherResponse): WeatherData {
    return {
      name: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      condition: data.weather[0].main,
      description: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      icon: data.weather[0].icon,
      feelsLike: Math.round(data.main.feels_like),
      pressure: data.main.pressure,
      visibility: Math.round(data.visibility / 1000),
    };
  }
}