import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { weatherAPI, locationsAPI } from '../services/api';
import './MapView.css';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

// Custom marker icons based on temperature
const createCustomIcon = (temperature) => {
  let color = '#3388ff'; // Default blue
  
  if (temperature >= 30) {
    color = '#ff4444'; // Red for hot
  } else if (temperature >= 20) {
    color = '#ff8800'; // Orange for warm
  } else if (temperature >= 10) {
    color = '#44ff44'; // Green for mild
  } else {
    color = '#4488ff'; // Blue for cold
  }

  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="
      background-color: ${color};
      width: 20px;
      height: 20px;
      border-radius: 50%;
      border: 2px solid white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  });
};

// Component to handle map clicks
function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click: (e) => {
      onMapClick(e.latlng);
    },
  });
  return null;
}

const MapView = () => {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newLocation, setNewLocation] = useState({
    name: '',
    latitude: '',
    longitude: ''
  });

  // Default center (Mumbai)
  const defaultCenter = [19.0760, 72.8777];
  const defaultZoom = 5;

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await locationsAPI.getAllLocations();
      setLocations(response.data);
    } catch (err) {
      setError('Failed to fetch locations. Please check your backend connection.');
      console.error('Error fetching locations:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleMapClick = async (latlng) => {
    try {
      // Fetch weather data for clicked location
      const response = await weatherAPI.getCurrentWeather(latlng.lat, latlng.lng);
      const weatherData = response.data;
      
      // Create new location object
      const newLocationData = {
        id: Date.now(), // Temporary ID
        name: weatherData.location || `Location ${latlng.lat.toFixed(4)}, ${latlng.lng.toFixed(4)}`,
        latitude: latlng.lat,
        longitude: latlng.lng,
        temperature: weatherData.temperature,
        humidity: weatherData.humidity,
        pressure: weatherData.pressure,
        description: weatherData.description,
        lastUpdated: new Date().toISOString()
      };
      
      // Add to locations array
      setLocations(prev => [...prev, newLocationData]);
    } catch (err) {
      console.error('Error fetching weather for clicked location:', err);
    }
  };

  const handleAddLocation = async (e) => {
    e.preventDefault();
    if (!newLocation.name || !newLocation.latitude || !newLocation.longitude) {
      alert('Please fill in all fields');
      return;
    }

    try {
      const locationData = {
        name: newLocation.name,
        latitude: parseFloat(newLocation.latitude),
        longitude: parseFloat(newLocation.longitude)
      };
      
      const response = await locationsAPI.addLocation(locationData);
      const addedLocation = response.data;
      
      setLocations(prev => [...prev, addedLocation]);
      setNewLocation({ name: '', latitude: '', longitude: '' });
      setShowAddForm(false);
    } catch (err) {
      alert('Failed to add location. Please check coordinates and try again.');
      console.error('Error adding location:', err);
    }
  };

  const formatLastUpdated = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading weather map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="map-container">
      <div className="map-header">
        <h1>Weather Map</h1>
        <p>Click anywhere on the map to add a new location</p>
        <button 
          className="btn btn-primary"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? 'Cancel' : 'Add Location'}
        </button>
      </div>

      {showAddForm && (
        <div className="add-location-form">
          <h3>Add New Location</h3>
          <form onSubmit={handleAddLocation}>
            <div className="form-group">
              <label htmlFor="name">Location Name:</label>
              <input
                type="text"
                id="name"
                value={newLocation.name}
                onChange={(e) => setNewLocation({...newLocation, name: e.target.value})}
                placeholder="e.g., Paris"
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="latitude">Latitude:</label>
                <input
                  type="number"
                  id="latitude"
                  value={newLocation.latitude}
                  onChange={(e) => setNewLocation({...newLocation, latitude: e.target.value})}
                  placeholder="e.g., 48.8566"
                  step="0.0001"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="longitude">Longitude:</label>
                <input
                  type="number"
                  id="longitude"
                  value={newLocation.longitude}
                  onChange={(e) => setNewLocation({...newLocation, longitude: e.target.value})}
                  placeholder="e.g., 2.3522"
                  step="0.0001"
                  required
                />
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">Add Location</button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => setShowAddForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {error && (
        <div className="error">
          <h3>Error</h3>
          <p>{error}</p>
        </div>
      )}

      <div className="map-wrapper">
        <MapContainer
          center={defaultCenter}
          zoom={defaultZoom}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          <MapClickHandler onMapClick={handleMapClick} />
          
          {locations.map((location) => (
            <Marker
              key={location.id}
              position={[location.latitude, location.longitude]}
              icon={createCustomIcon(location.temperature)}
            >
              <Popup>
                <div className="popup-content">
                  <h3>{location.name}</h3>
                  <div className="weather-info">
                    <div className="temperature">
                      <span className="temp-value">{Math.round(location.temperature)}°C</span>
                    </div>
                    <div className="weather-details">
                      <p><strong>Humidity:</strong> {location.humidity}%</p>
                      <p><strong>Pressure:</strong> {location.pressure} hPa</p>
                      <p><strong>Condition:</strong> {location.description}</p>
                      <p><strong>Last Updated:</strong> {formatLastUpdated(location.lastUpdated)}</p>
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <div className="map-legend">
        <h4>Temperature Legend</h4>
        <div className="legend-items">
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#ff4444' }}></div>
            <span>Hot (&ge;30°C)</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#ff8800' }}></div>
            <span>Warm (20-29°C)</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#44ff44' }}></div>
            <span>Mild (10-19°C)</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#4488ff' }}></div>
            <span>Cold (&lt;10°C)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapView;
