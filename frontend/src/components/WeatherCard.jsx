import React from 'react';

const WeatherCard = ({ weather, location }) => {
  if (!weather) return null;

  const { main, weather: weatherInfo, wind } = weather;
  const weatherData = weatherInfo?.[0];

  return (
    <div className="weather-card">
      <h3>{location?.name || 'Current Weather'}</h3>
      <div className="weather-info">
        <div className="weather-icon">
          {weatherData?.icon ? (
            <img 
              src={`https://openweathermap.org/img/wn/${weatherData.icon}@2x.png`} 
              alt={weatherData.description}
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          ) : (
            '🌤️'
          )}
        </div>
        <div className="weather-details">
          <p className="temperature">
            {Math.round(main?.temp)}°C
          </p>
          <p className="description">
            {weatherData?.description || 'N/A'}
          </p>
        </div>
      </div>
      <div className="weather-stats">
        <div className="stat">
          <span className="stat-label">Feels like</span>
          <span className="stat-value">{Math.round(main?.feels_like)}°C</span>
        </div>
        <div className="stat">
          <span className="stat-label">Humidity</span>
          <span className="stat-value">{main?.humidity}%</span>
        </div>
        <div className="stat">
          <span className="stat-label">Pressure</span>
          <span className="stat-value">{main?.pressure} hPa</span>
        </div>
        <div className="stat">
          <span className="stat-label">Wind</span>
          <span className="stat-value">{wind?.speed} m/s</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
