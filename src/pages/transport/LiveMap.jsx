// frontend/src/pages/transport/LiveMap.jsx

import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { fetchLocations } from '../../api/transportApi';

// Fix default marker icon issue with Leaflet in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png')
});

const LiveMap = () => {
  const [locations, setLocations] = useState([]);

  const loadLocations = async () => {
    try {
      const data = await fetchLocations();
      setLocations(data);
    } catch (err) {
      console.error('Error loading locations', err);
    }
  };

  useEffect(() => {
    loadLocations();
    const interval = setInterval(loadLocations, 5000); // poll every 5s
    return () => clearInterval(interval);
  }, []);

  // Default map center (fallback if no locations)
  const defaultPosition = [28.6139, 77.2090]; // example coordinates (Delhi)
  const center = locations.length ? [locations[0].lat, locations[0].lng] : defaultPosition;

  return (
    <MapContainer center={center} zoom={12} style={{ height: '400px', width: '100%' }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
        url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
      />
      {locations.map((loc) => (
        <Marker key={loc.vehicleId} position={[loc.lat, loc.lng]}>
          <Popup>
            <div>
              <strong>Vehicle ID:</strong> {loc.vehicleId}<br />
              <strong>Updated:</strong> {new Date(loc.updatedAt).toLocaleString()}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default LiveMap;
