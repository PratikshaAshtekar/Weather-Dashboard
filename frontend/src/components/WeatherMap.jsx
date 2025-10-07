import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const WeatherMap = ({ locations = [], selectedLocation, onLocationSelect }) => {
  const [map, setMap] = useState(null);

  useEffect(() => {
    if (map && selectedLocation) {
      map.setView([selectedLocation.latitude, selectedLocation.longitude], 10);
    }
  }, [map, selectedLocation]);

  const defaultCenter = [40.7128, -74.0060]; // New York
  const defaultZoom = 10;

  return (
    <div className="map-container">
      <MapContainer
        center={selectedLocation ? [selectedLocation.latitude, selectedLocation.longitude] : defaultCenter}
        zoom={defaultZoom}
        style={{ height: '100%', width: '100%' }}
        whenCreated={setMap}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {locations.map((location) => (
          <Marker
            key={location.id}
            position={[location.latitude, location.longitude]}
            eventHandlers={{
              click: () => onLocationSelect && onLocationSelect(location),
            }}
          >
            <Popup>
              <div>
                <h4>{location.name}</h4>
                <p>Lat: {location.latitude.toFixed(4)}</p>
                <p>Lng: {location.longitude.toFixed(4)}</p>
                {location.country && <p>Country: {location.country}</p>}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default WeatherMap;
