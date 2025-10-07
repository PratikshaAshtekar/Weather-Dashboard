import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { weatherAPI } from '../services/api';
import './Forecast.css';

const Forecast = () => {
  const [forecastData, setForecastData] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState('Mumbai');
  const [chartType, setChartType] = useState('line');

  const locations = [
    { name: 'Mumbai', latitude: 19.0760, longitude: 72.8777 },
    { name: 'New York', latitude: 40.7128, longitude: -74.0060 },
    { name: 'London', latitude: 51.5074, longitude: -0.1278 },
    { name: 'Tokyo', latitude: 35.6762, longitude: 139.6503 },
  ];

  useEffect(() => {
    fetchForecast();
  }, [selectedLocation]);

  const fetchForecast = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const location = locations.find(loc => loc.name === selectedLocation);
      if (!location) return;

      const response = await weatherAPI.getForecast(location.latitude, location.longitude);
      setForecastData(response.data);
      processForecastData(response.data);
    } catch (err) {
      setError('Failed to fetch forecast data. Please check your backend connection.');
      console.error('Error fetching forecast:', err);
    } finally {
      setLoading(false);
    }
  };

  const processForecastData = (data) => {
    if (!data || !data.list) return;

    const processedData = data.list.slice(0, 7).map((item, index) => {
      const date = new Date(item.dt * 1000);
      return {
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        temperature: Math.round(item.main.temp),
        maxTemp: Math.round(item.main.temp_max),
        minTemp: Math.round(item.main.temp_min),
        humidity: item.main.humidity,
        pressure: item.main.pressure,
        windSpeed: item.wind.speed,
        description: item.weather[0].description,
        icon: item.weather[0].icon,
        fullDate: date
      };
    });

    setChartData(processedData);
  };

  const handleLocationChange = (e) => {
    setSelectedLocation(e.target.value);
  };

  const handleChartTypeChange = (e) => {
    setChartType(e.target.value);
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading forecast data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="header">
        <h1>7-Day Weather Forecast</h1>
        <p>Temperature and weather trends for the next week</p>
      </div>

      <div className="controls">
        <div className="control-group">
          <label htmlFor="location">Select Location:</label>
          <select 
            id="location" 
            value={selectedLocation} 
            onChange={handleLocationChange}
            className="location-select"
          >
            {locations.map(location => (
              <option key={location.name} value={location.name}>
                {location.name}
              </option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="chartType">Chart Type:</label>
          <select 
            id="chartType" 
            value={chartType} 
            onChange={handleChartTypeChange}
            className="chart-select"
          >
            <option value="line">Line Chart</option>
            <option value="bar">Bar Chart</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="error">
          <h3>Error</h3>
          <p>{error}</p>
        </div>
      )}

      {chartData.length > 0 && (
        <div className="charts-section">
          <div className="chart-container">
            <h3>Temperature Forecast</h3>
            <ResponsiveContainer width="100%" height={400}>
              {chartType === 'line' ? (
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="day" 
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis 
                    label={{ value: 'Temperature (°C)', angle: -90, position: 'insideLeft' }}
                    tick={{ fontSize: 12 }}
                  />
                  <Tooltip 
                    formatter={(value, name) => [`${value}°C`, name]}
                    labelFormatter={(label, payload) => {
                      if (payload && payload[0]) {
                        return payload[0].payload.date;
                      }
                      return label;
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="temperature" 
                    stroke="#667eea" 
                    strokeWidth={3}
                    name="Temperature"
                    dot={{ fill: '#667eea', strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="maxTemp" 
                    stroke="#ff6b6b" 
                    strokeWidth={2}
                    name="Max Temp"
                    strokeDasharray="5 5"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="minTemp" 
                    stroke="#4ecdc4" 
                    strokeWidth={2}
                    name="Min Temp"
                    strokeDasharray="5 5"
                  />
                </LineChart>
              ) : (
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="day" 
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis 
                    label={{ value: 'Temperature (°C)', angle: -90, position: 'insideLeft' }}
                    tick={{ fontSize: 12 }}
                  />
                  <Tooltip 
                    formatter={(value, name) => [`${value}°C`, name]}
                    labelFormatter={(label, payload) => {
                      if (payload && payload[0]) {
                        return payload[0].payload.date;
                      }
                      return label;
                    }}
                  />
                  <Legend />
                  <Bar dataKey="temperature" fill="#667eea" name="Temperature" />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>

          <div className="chart-container">
            <h3>Humidity Forecast</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="day" 
                  tick={{ fontSize: 12 }}
                />
                <YAxis 
                  label={{ value: 'Humidity (%)', angle: -90, position: 'insideLeft' }}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip 
                  formatter={(value, name) => [`${value}%`, name]}
                  labelFormatter={(label, payload) => {
                    if (payload && payload[0]) {
                      return payload[0].payload.date;
                    }
                    return label;
                  }}
                />
                <Legend />
                <Bar dataKey="humidity" fill="#4ecdc4" name="Humidity" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {chartData.length > 0 && (
        <div className="forecast-cards">
          <h3>Daily Forecast Details</h3>
          <div className="cards-grid">
            {chartData.map((day, index) => (
              <div key={index} className="forecast-card">
                <div className="card-header">
                  <h4>{day.day}</h4>
                  <p className="date">{day.date}</p>
                </div>
                
                <div className="weather-icon">
                  <img 
                    src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`} 
                    alt={day.description}
                    className="weather-img"
                  />
                </div>
                
                <div className="temperature-display">
                  <span className="temp-main">{day.temperature}°C</span>
                  <div className="temp-range">
                    <span className="temp-high">↑ {day.maxTemp}°</span>
                    <span className="temp-low">↓ {day.minTemp}°</span>
                  </div>
                </div>
                
                <div className="weather-details">
                  <p className="description">{day.description}</p>
                  <div className="stats">
                    <div className="stat">
                      <span className="stat-label">Humidity</span>
                      <span className="stat-value">{day.humidity}%</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Pressure</span>
                      <span className="stat-value">{day.pressure} hPa</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Wind</span>
                      <span className="stat-value">{day.windSpeed} m/s</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Forecast;
