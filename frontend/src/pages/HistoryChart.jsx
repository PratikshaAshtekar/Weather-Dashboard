import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { historyAPI } from '../services/api';
import './HistoryChart.css';

const HistoryChart = () => {
  const [historyData, setHistoryData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDays, setSelectedDays] = useState(7);
  const [selectedLocation, setSelectedLocation] = useState(1);
  const [chartType, setChartType] = useState('line');

  const locations = [
    { id: 1, name: 'Mumbai', latitude: 19.0760, longitude: 72.8777 },
    { id: 2, name: 'New York', latitude: 40.7128, longitude: -74.0060 },
    { id: 3, name: 'London', latitude: 51.5074, longitude: -0.1278 },
    { id: 4, name: 'Tokyo', latitude: 35.6762, longitude: 139.6503 },
  ];

  const dayOptions = [3, 7, 14, 30];

  useEffect(() => {
    fetchHistoryData();
  }, [selectedLocation, selectedDays]);

  const fetchHistoryData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await historyAPI.getRecentWeatherHistory(selectedLocation, selectedDays);
      processHistoryData(response.data);
    } catch (err) {
      setError('Failed to fetch historical data. Please check your backend connection.');
      console.error('Error fetching history:', err);
    } finally {
      setLoading(false);
    }
  };

  const processHistoryData = (data) => {
    if (!data || !Array.isArray(data)) {
      setHistoryData([]);
      return;
    }

    const processedData = data.map(item => ({
      date: new Date(item.date).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      }),
      fullDate: new Date(item.date).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }),
      temperature: Math.round(item.temperature * 10) / 10,
      humidity: Math.round(item.humidity * 10) / 10,
      pressure: Math.round(item.pressure * 10) / 10,
      timestamp: item.date
    }));

    setHistoryData(processedData);
  };

  const handleLocationChange = (e) => {
    setSelectedLocation(parseInt(e.target.value));
  };

  const handleDaysChange = (e) => {
    setSelectedDays(parseInt(e.target.value));
  };

  const handleChartTypeChange = (e) => {
    setChartType(e.target.value);
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading historical data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Weather History & Trends</h1>
        <p>Historical weather data and temperature patterns</p>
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
              <option key={location.id} value={location.id}>
                {location.name}
              </option>
            ))}
          </select>
        </div>
        
        <div className="control-group">
          <label htmlFor="days">Time Period:</label>
          <select 
            id="days" 
            value={selectedDays} 
            onChange={handleDaysChange}
            className="days-select"
          >
            {dayOptions.map(days => (
              <option key={days} value={days}>
                Last {days} days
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
            <option value="area">Area Chart</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="error">
          <h3>Error</h3>
          <p>{error}</p>
        </div>
      )}

      {historyData.length > 0 ? (
        <div className="charts-section">
          <div className="chart-container">
            <h3>Temperature Trend</h3>
            <ResponsiveContainer width="100%" height={400}>
              {chartType === 'line' ? (
                <LineChart data={historyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="date" 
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
                        return payload[0].payload.fullDate;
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
                    activeDot={{ r: 6, stroke: '#667eea', strokeWidth: 2 }}
                  />
                </LineChart>
              ) : (
                <AreaChart data={historyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="date" 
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
                        return payload[0].payload.fullDate;
                      }
                      return label;
                    }}
                  />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="temperature" 
                    stroke="#667eea" 
                    fill="#667eea"
                    fillOpacity={0.3}
                    name="Temperature"
                  />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>

          <div className="chart-container">
            <h3>Humidity Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              {chartType === 'line' ? (
                <LineChart data={historyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="date" 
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
                        return payload[0].payload.fullDate;
                      }
                      return label;
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="humidity" 
                    stroke="#4ecdc4" 
                    strokeWidth={3}
                    name="Humidity"
                    dot={{ fill: '#4ecdc4', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: '#4ecdc4', strokeWidth: 2 }}
                  />
                </LineChart>
              ) : (
                <AreaChart data={historyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="date" 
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
                        return payload[0].payload.fullDate;
                      }
                      return label;
                    }}
                  />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="humidity" 
                    stroke="#4ecdc4" 
                    fill="#4ecdc4"
                    fillOpacity={0.3}
                    name="Humidity"
                  />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>

          <div className="chart-container">
            <h3>Pressure Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              {chartType === 'line' ? (
                <LineChart data={historyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="date" 
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis 
                    label={{ value: 'Pressure (hPa)', angle: -90, position: 'insideLeft' }}
                    tick={{ fontSize: 12 }}
                  />
                  <Tooltip 
                    formatter={(value, name) => [`${value} hPa`, name]}
                    labelFormatter={(label, payload) => {
                      if (payload && payload[0]) {
                        return payload[0].payload.fullDate;
                      }
                      return label;
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="pressure" 
                    stroke="#ff6b6b" 
                    strokeWidth={3}
                    name="Pressure"
                    dot={{ fill: '#ff6b6b', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: '#ff6b6b', strokeWidth: 2 }}
                  />
                </LineChart>
              ) : (
                <AreaChart data={historyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="date" 
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis 
                    label={{ value: 'Pressure (hPa)', angle: -90, position: 'insideLeft' }}
                    tick={{ fontSize: 12 }}
                  />
                  <Tooltip 
                    formatter={(value, name) => [`${value} hPa`, name]}
                    labelFormatter={(label, payload) => {
                      if (payload && payload[0]) {
                        return payload[0].payload.fullDate;
                      }
                      return label;
                    }}
                  />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="pressure" 
                    stroke="#ff6b6b" 
                    fill="#ff6b6b"
                    fillOpacity={0.3}
                    name="Pressure"
                  />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
        <div className="no-data">
          <h3>No Historical Data Available</h3>
          <p>No weather history found for the selected location and time period.</p>
          <p>Try selecting a different location or time period.</p>
        </div>
      )}

      {historyData.length > 0 && (
        <div className="data-summary">
          <h3>Data Summary</h3>
          <div className="summary-cards">
            <div className="summary-card">
              <h4>Temperature</h4>
              <p>Avg: {Math.round(historyData.reduce((sum, item) => sum + item.temperature, 0) / historyData.length)}°C</p>
              <p>Min: {Math.min(...historyData.map(item => item.temperature))}°C</p>
              <p>Max: {Math.max(...historyData.map(item => item.temperature))}°C</p>
            </div>
            <div className="summary-card">
              <h4>Humidity</h4>
              <p>Avg: {Math.round(historyData.reduce((sum, item) => sum + item.humidity, 0) / historyData.length)}%</p>
              <p>Min: {Math.min(...historyData.map(item => item.humidity))}%</p>
              <p>Max: {Math.max(...historyData.map(item => item.humidity))}%</p>
            </div>
            <div className="summary-card">
              <h4>Pressure</h4>
              <p>Avg: {Math.round(historyData.reduce((sum, item) => sum + item.pressure, 0) / historyData.length)} hPa</p>
              <p>Min: {Math.min(...historyData.map(item => item.pressure))} hPa</p>
              <p>Max: {Math.max(...historyData.map(item => item.pressure))} hPa</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoryChart;
