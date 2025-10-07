import React, { useState, useEffect } from 'react';
import WeatherMap from '../components/WeatherMap';

const Settings = () => {
  const [locations, setLocations] = useState([
    { id: 1, name: 'New York', latitude: 40.7128, longitude: -74.0060, country: 'US', isDefault: true },
    { id: 2, name: 'London', latitude: 51.5074, longitude: -0.1278, country: 'UK', isDefault: false },
    { id: 3, name: 'Tokyo', latitude: 35.6762, longitude: 139.6503, country: 'JP', isDefault: false },
  ]);
  
  const [showForm, setShowForm] = useState(false);
  const [editingLocation, setEditingLocation] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    latitude: '',
    longitude: '',
    country: '',
    state: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingLocation) {
      // Update existing location
      setLocations(locations.map(loc => 
        loc.id === editingLocation.id 
          ? { ...loc, ...formData, latitude: parseFloat(formData.latitude), longitude: parseFloat(formData.longitude) }
          : loc
      ));
    } else {
      // Add new location
      const newLocation = {
        id: Math.max(...locations.map(l => l.id)) + 1,
        ...formData,
        latitude: parseFloat(formData.latitude),
        longitude: parseFloat(formData.longitude),
        isDefault: locations.length === 0
      };
      setLocations([...locations, newLocation]);
    }
    
    setShowForm(false);
    setEditingLocation(null);
    setFormData({ name: '', latitude: '', longitude: '', country: '', state: '' });
  };

  const handleEdit = (location) => {
    setEditingLocation(location);
    setFormData({
      name: location.name,
      latitude: location.latitude.toString(),
      longitude: location.longitude.toString(),
      country: location.country || '',
      state: location.state || ''
    });
    setShowForm(true);
  };

  const handleDelete = (locationId) => {
    if (window.confirm('Are you sure you want to delete this location?')) {
      setLocations(locations.filter(loc => loc.id !== locationId));
    }
  };

  const setDefaultLocation = (locationId) => {
    setLocations(locations.map(loc => ({
      ...loc,
      isDefault: loc.id === locationId
    })));
  };

  const handleMapClick = (lat, lng) => {
    setFormData({
      ...formData,
      latitude: lat.toFixed(4),
      longitude: lng.toFixed(4)
    });
  };

  return (
    <div className="container">
      <h1>Settings & Locations</h1>
      
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>Manage Locations</h3>
          <button 
            className="btn" 
            onClick={() => setShowForm(true)}
          >
            Add New Location
          </button>
        </div>
      </div>

      {showForm && (
        <div className="card">
          <h3>{editingLocation ? 'Edit Location' : 'Add New Location'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Location Name:</label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div className="form-group">
                <label htmlFor="latitude">Latitude:</label>
                <input
                  type="number"
                  id="latitude"
                  step="0.0001"
                  value={formData.latitude}
                  onChange={(e) => setFormData({...formData, latitude: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="longitude">Longitude:</label>
                <input
                  type="number"
                  id="longitude"
                  step="0.0001"
                  value={formData.longitude}
                  onChange={(e) => setFormData({...formData, longitude: e.target.value})}
                  required
                />
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div className="form-group">
                <label htmlFor="country">Country:</label>
                <input
                  type="text"
                  id="country"
                  value={formData.country}
                  onChange={(e) => setFormData({...formData, country: e.target.value})}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="state">State/Province:</label>
                <input
                  type="text"
                  id="state"
                  value={formData.state}
                  onChange={(e) => setFormData({...formData, state: e.target.value})}
                />
              </div>
            </div>
            
            <div className="form-group">
              <label>Click on the map to set coordinates:</label>
              <div style={{ height: '300px', marginTop: '10px' }}>
                <WeatherMap
                  locations={locations}
                  onMapClick={handleMapClick}
                />
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn">
                {editingLocation ? 'Update Location' : 'Add Location'}
              </button>
              <button 
                type="button" 
                className="btn" 
                onClick={() => {
                  setShowForm(false);
                  setEditingLocation(null);
                  setFormData({ name: '', latitude: '', longitude: '', country: '', state: '' });
                }}
                style={{ background: '#666' }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="weather-grid">
        {locations.map(location => (
          <div key={location.id} className="weather-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>
                {location.name}
                {location.isDefault && <span style={{ color: '#28a745', marginLeft: '10px' }}>★ Default</span>}
              </h3>
              <div style={{ display: 'flex', gap: '10px' }}>
                {!location.isDefault && (
                  <button
                    className="btn"
                    onClick={() => setDefaultLocation(location.id)}
                    style={{ fontSize: '12px', padding: '5px 10px', background: '#28a745' }}
                  >
                    Set Default
                  </button>
                )}
                <button
                  className="btn"
                  onClick={() => handleEdit(location)}
                  style={{ fontSize: '12px', padding: '5px 10px', background: '#007bff' }}
                >
                  Edit
                </button>
                <button
                  className="btn"
                  onClick={() => handleDelete(location.id)}
                  style={{ fontSize: '12px', padding: '5px 10px', background: '#dc3545' }}
                >
                  Delete
                </button>
              </div>
            </div>
            
            <div className="weather-stats">
              <div className="stat">
                <span className="stat-label">Coordinates</span>
                <span className="stat-value">
                  {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                </span>
              </div>
              {location.country && (
                <div className="stat">
                  <span className="stat-label">Country</span>
                  <span className="stat-value">{location.country}</span>
                </div>
              )}
              {location.state && (
                <div className="stat">
                  <span className="stat-label">State/Province</span>
                  <span className="stat-value">{location.state}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <h3>Location Map</h3>
        <WeatherMap locations={locations} />
      </div>
    </div>
  );
};

export default Settings;
