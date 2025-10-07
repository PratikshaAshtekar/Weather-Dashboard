import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Weather API
export const weatherAPI = {
  getCurrentWeather: (latitude, longitude) => 
    api.get(`/weather/current?lat=${latitude}&lon=${longitude}`),
  getForecast: (latitude, longitude) => 
    api.get(`/weather/forecast?lat=${latitude}&lon=${longitude}`),
  getPing: () => api.get('/weather/ping'),
  getUsers: () => api.get('/weather/users'),
  testDatabase: () => api.get('/weather/test-database'),
};

// History API
export const historyAPI = {
  getWeatherHistory: (locationId) => api.get(`/history/${locationId}`),
  getWeatherHistoryByDateRange: (locationId, startDate, endDate) => 
    api.get(`/history/${locationId}/range?startDate=${startDate}&endDate=${endDate}`),
  getRecentWeatherHistory: (locationId, days) => 
    api.get(`/history/${locationId}/recent/${days}`),
  getWeatherStatistics: (locationId, days) => 
    api.get(`/history/${locationId}/statistics/${days}`),
  getTemperatureTrend: (locationId, days) => 
    api.get(`/history/${locationId}/trend/temperature/${days}`),
  getHumidityTrend: (locationId, days) => 
    api.get(`/history/${locationId}/trend/humidity/${days}`),
};

// Alerts API
export const alertsAPI = {
  getUserAlerts: (userId) => api.get(`/alerts/user/${userId}`),
  getActiveAlerts: (userId) => api.get(`/alerts/user/${userId}/active`),
  createAlert: (alert) => api.post('/alerts', alert),
  updateAlert: (alertId, alert) => api.put(`/alerts/${alertId}`, alert),
  deleteAlert: (alertId) => api.delete(`/alerts/${alertId}`),
};

// Locations API
export const locationsAPI = {
  getAllLocations: () => api.get('/locations'),
  getLocationById: (id) => api.get(`/locations/${id}`),
  addLocation: (location) => api.post('/locations', location),
  updateLocation: (id, location) => api.put(`/locations/${id}`, location),
  deleteLocation: (id) => api.delete(`/locations/${id}`),
  refreshWeatherData: (id) => api.post(`/locations/${id}/refresh-weather`),
};

export default api;
