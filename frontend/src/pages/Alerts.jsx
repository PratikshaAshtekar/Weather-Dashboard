import React, { useState, useEffect } from 'react';
import { alertsAPI } from '../services/api';

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingAlert, setEditingAlert] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    condition: 'temperature_above',
    threshold: '',
    locationId: 1,
    userId: 1
  });

  const conditionOptions = [
    { value: 'temperature_above', label: 'Temperature Above' },
    { value: 'temperature_below', label: 'Temperature Below' },
    { value: 'humidity_above', label: 'Humidity Above' },
    { value: 'humidity_below', label: 'Humidity Below' },
    { value: 'pressure_above', label: 'Pressure Above' },
    { value: 'pressure_below', label: 'Pressure Below' },
  ];

  const locations = [
    { id: 1, name: 'New York' },
    { id: 2, name: 'London' },
    { id: 3, name: 'Tokyo' },
  ];

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await alertsAPI.getUserAlerts(1); // Using demo user ID
      setAlerts(response.data);
    } catch (err) {
      setError('Failed to fetch alerts. Please check your API configuration.');
      console.error('Error fetching alerts:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingAlert) {
        await alertsAPI.updateAlert(editingAlert.id, formData);
      } else {
        await alertsAPI.createAlert(formData);
      }
      setShowForm(false);
      setEditingAlert(null);
      setFormData({
        name: '',
        condition: 'temperature_above',
        threshold: '',
        locationId: 1,
        userId: 1
      });
      fetchAlerts();
    } catch (err) {
      setError('Failed to save alert.');
      console.error('Error saving alert:', err);
    }
  };

  const handleEdit = (alert) => {
    setEditingAlert(alert);
    setFormData({
      name: alert.name,
      condition: alert.condition,
      threshold: alert.threshold.toString(),
      locationId: alert.location?.id || 1,
      userId: alert.user?.id || 1
    });
    setShowForm(true);
  };

  const handleDelete = async (alertId) => {
    if (window.confirm('Are you sure you want to delete this alert?')) {
      try {
        await alertsAPI.deleteAlert(alertId);
        fetchAlerts();
      } catch (err) {
        setError('Failed to delete alert.');
        console.error('Error deleting alert:', err);
      }
    }
  };

  const toggleAlertStatus = async (alert) => {
    try {
      await alertsAPI.updateAlert(alert.id, {
        ...alert,
        isActive: !alert.isActive
      });
      fetchAlerts();
    } catch (err) {
      setError('Failed to update alert status.');
      console.error('Error updating alert:', err);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading alerts...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Weather Alerts</h1>
      
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>Manage Alerts</h3>
          <button 
            className="btn" 
            onClick={() => setShowForm(true)}
          >
            Add New Alert
          </button>
        </div>
      </div>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      {showForm && (
        <div className="card">
          <h3>{editingAlert ? 'Edit Alert' : 'Create New Alert'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Alert Name:</label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="condition">Condition:</label>
              <select
                id="condition"
                value={formData.condition}
                onChange={(e) => setFormData({...formData, condition: e.target.value})}
                required
              >
                {conditionOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="threshold">Threshold Value:</label>
              <input
                type="number"
                id="threshold"
                step="0.1"
                value={formData.threshold}
                onChange={(e) => setFormData({...formData, threshold: e.target.value})}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="location">Location:</label>
              <select
                id="location"
                value={formData.locationId}
                onChange={(e) => setFormData({...formData, locationId: parseInt(e.target.value)})}
                required
              >
                {locations.map(location => (
                  <option key={location.id} value={location.id}>
                    {location.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn">
                {editingAlert ? 'Update Alert' : 'Create Alert'}
              </button>
              <button 
                type="button" 
                className="btn" 
                onClick={() => {
                  setShowForm(false);
                  setEditingAlert(null);
                  setFormData({
                    name: '',
                    condition: 'temperature_above',
                    threshold: '',
                    locationId: 1,
                    userId: 1
                  });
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
        {alerts.map(alert => (
          <div key={alert.id} className="weather-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>{alert.name}</h3>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  className={`btn ${alert.isActive ? '' : 'btn-secondary'}`}
                  onClick={() => toggleAlertStatus(alert)}
                  style={{ 
                    fontSize: '12px', 
                    padding: '5px 10px',
                    background: alert.isActive ? '#28a745' : '#6c757d'
                  }}
                >
                  {alert.isActive ? 'Active' : 'Inactive'}
                </button>
                <button
                  className="btn"
                  onClick={() => handleEdit(alert)}
                  style={{ fontSize: '12px', padding: '5px 10px', background: '#007bff' }}
                >
                  Edit
                </button>
                <button
                  className="btn"
                  onClick={() => handleDelete(alert.id)}
                  style={{ fontSize: '12px', padding: '5px 10px', background: '#dc3545' }}
                >
                  Delete
                </button>
              </div>
            </div>
            
            <div className="weather-stats">
              <div className="stat">
                <span className="stat-label">Condition</span>
                <span className="stat-value">
                  {conditionOptions.find(opt => opt.value === alert.condition)?.label}
                </span>
              </div>
              <div className="stat">
                <span className="stat-label">Threshold</span>
                <span className="stat-value">{alert.threshold}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Location</span>
                <span className="stat-value">
                  {locations.find(loc => loc.id === alert.locationId)?.name || 'Unknown'}
                </span>
              </div>
              {alert.lastTriggered && (
                <div className="stat">
                  <span className="stat-label">Last Triggered</span>
                  <span className="stat-value">
                    {new Date(alert.lastTriggered).toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {alerts.length === 0 && !loading && (
        <div className="card">
          <p>No alerts configured. Create your first alert to get started!</p>
        </div>
      )}
    </div>
  );
};

export default Alerts;
