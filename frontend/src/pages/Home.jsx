import React, { useState, useEffect } from 'react';
import { weatherAPI } from '../services/api';
import { 
  FiMapPin, 
  FiThermometer, 
  FiDroplet, 
  FiWind, 
  FiEye,
  FiSun,
  FiCloud,
  FiCloudRain,
  FiCloudSnow,
  FiCloudLightning
} from 'react-icons/fi';

const Home = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchLat, setSearchLat] = useState('');
  const [searchLon, setSearchLon] = useState('');

  // Default coordinates for Mumbai
  const defaultLat = 19.0760;
  const defaultLon = 72.8777;

  useEffect(() => {
    fetchWeatherData(defaultLat, defaultLon);
  }, []);

  const fetchWeatherData = async (latitude, longitude) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await weatherAPI.getCurrentWeather(latitude, longitude);
      setWeatherData(response.data);
    } catch (err) {
      setError('Failed to fetch weather data. Please check your backend connection.');
      console.error('Error fetching weather:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchLat && searchLon) {
      fetchWeatherData(parseFloat(searchLat), parseFloat(searchLon));
    }
  };

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  const getWeatherIconComponent = (description) => {
    const desc = description?.toLowerCase() || '';
    if (desc.includes('clear') || desc.includes('sunny')) return FiSun;
    if (desc.includes('cloud')) return FiCloud;
    if (desc.includes('rain')) return FiCloudRain;
    if (desc.includes('snow')) return FiCloudSnow;
    if (desc.includes('thunder') || desc.includes('storm')) return FiCloudLightning;
    return FiSun;
  };

  const getTemperatureColor = (temp) => {
    if (temp >= 30) return 'temperature-hot';
    if (temp >= 20) return 'temperature-warm';
    if (temp >= 10) return 'temperature-mild';
    return 'temperature-cold';
  };

  const getWeatherBackground = (description) => {
    const desc = description?.toLowerCase() || '';
    if (desc.includes('clear')) return 'from-yellow-100 to-orange-100 dark:from-yellow-900/20 dark:to-orange-900/20';
    if (desc.includes('cloud')) return 'from-gray-100 to-blue-100 dark:from-gray-800 dark:to-blue-900/20';
    if (desc.includes('rain')) return 'from-blue-100 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20';
    if (desc.includes('snow')) return 'from-blue-50 to-cyan-100 dark:from-blue-900/20 dark:to-cyan-900/20';
    return 'from-blue-50 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400 text-lg">Loading weather data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent mb-4">
            Weather Dashboard
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Get real-time weather information for any location
          </p>
        </div>

        {/* Search Form */}
        <div className="card mb-8">
          <form onSubmit={handleSearch} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="latitude" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Latitude
                </label>
                <input
                  type="number"
                  id="latitude"
                  value={searchLat}
                  onChange={(e) => setSearchLat(e.target.value)}
                  placeholder="e.g., 19.0760"
                  step="0.0001"
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label htmlFor="longitude" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Longitude
                </label>
                <input
                  type="number"
                  id="longitude"
                  value={searchLon}
                  onChange={(e) => setSearchLon(e.target.value)}
                  placeholder="e.g., 72.8777"
                  step="0.0001"
                  className="input-field"
                  required
                />
              </div>
            </div>
            <button type="submit" className="btn-primary w-full md:w-auto">
              Get Weather
            </button>
          </form>

          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Quick Locations</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { name: 'Mumbai', lat: 19.0760, lon: 72.8777 },
                { name: 'New York', lat: 40.7128, lon: -74.0060 },
                { name: 'London', lat: 51.5074, lon: -0.1278 },
                { name: 'Tokyo', lat: 35.6762, lon: 139.6503 }
              ].map((location) => (
                <button
                  key={location.name}
                  className="btn-secondary text-sm"
                  onClick={() => fetchWeatherData(location.lat, location.lon)}
                >
                  {location.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-8">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800 dark:text-red-200">Error</h3>
                <p className="text-sm text-red-700 dark:text-red-300 mt-1">{error}</p>
                <p className="text-sm text-red-600 dark:text-red-400 mt-1">Make sure your backend is running on http://localhost:8080</p>
              </div>
            </div>
          </div>
        )}

        {weatherData && (
          <div className={`weather-card bg-gradient-to-br ${getWeatherBackground(weatherData.description)}`}>
            <div className="text-center mb-6">
              <div className="flex items-center justify-center mb-4">
                <FiMapPin className="w-5 h-5 text-gray-600 dark:text-gray-400 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {weatherData.location || 'Unknown Location'}
                </h2>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {weatherData.latitude?.toFixed(4)}, {weatherData.longitude?.toFixed(4)}
              </p>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between mb-8">
              <div className="text-center md:text-left mb-4 md:mb-0">
                <div className={`text-6xl font-light ${getTemperatureColor(weatherData.temperature)}`}>
                  {Math.round(weatherData.temperature)}°C
                </div>
                <div className="flex items-center justify-center md:justify-start mt-2">
                  {(() => {
                    const IconComponent = getWeatherIconComponent(weatherData.description);
                    return <IconComponent className="w-8 h-8 text-gray-600 dark:text-gray-400 mr-2" />;
                  })()}
                  <span className="text-lg text-gray-700 dark:text-gray-300 capitalize">
                    {weatherData.description || 'N/A'}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  Feels like {Math.round(weatherData.feelsLike)}°C
                </p>
              </div>

              <div className="flex-shrink-0">
                {weatherData.icon && (
                  <img
                    src={getWeatherIcon(weatherData.icon)}
                    alt={weatherData.description}
                    className="w-24 h-24 object-contain"
                  />
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white/50 dark:bg-gray-800/50 rounded-lg p-4 text-center">
                <FiDroplet className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Humidity</h4>
                <p className="text-xl font-semibold text-gray-900 dark:text-gray-100">{weatherData.humidity}%</p>
              </div>

              <div className="bg-white/50 dark:bg-gray-800/50 rounded-lg p-4 text-center">
                <FiThermometer className="w-6 h-6 text-red-500 mx-auto mb-2" />
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Pressure</h4>
                <p className="text-xl font-semibold text-gray-900 dark:text-gray-100">{weatherData.pressure} hPa</p>
              </div>

              <div className="bg-white/50 dark:bg-gray-800/50 rounded-lg p-4 text-center">
                <FiEye className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Min/Max</h4>
                <p className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                  {Math.round(weatherData.tempMin)}° / {Math.round(weatherData.tempMax)}°
                </p>
              </div>

              <div className="bg-white/50 dark:bg-gray-800/50 rounded-lg p-4 text-center">
                <FiWind className="w-6 h-6 text-purple-500 mx-auto mb-2" />
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Wind</h4>
                <p className="text-xl font-semibold text-gray-900 dark:text-gray-100">{weatherData.windSpeed} m/s</p>
              </div>
            </div>

            {weatherData.savedToDatabase && (
              <div className="mt-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-sm text-green-800 dark:text-green-200">
                    Weather data saved to database (ID: {weatherData.weatherHistoryId})
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
