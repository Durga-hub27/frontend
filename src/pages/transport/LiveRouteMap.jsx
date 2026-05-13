// frontend/src/pages/transport/LiveRouteMap.jsx

import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { fetchActiveRoutes, fetchLocations } from '../../api/transportApi';

import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

// Fix default marker icon issue with Leaflet in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl
});

const LiveRouteMap = () => {
  const [routes, setRoutes] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [locations, setLocations] = useState([]);

  const loadRoutes = async () => {
    try {
      const data = await fetchActiveRoutes();
      setRoutes(data);
    } catch (err) {
      console.error('Error loading active routes', err);
    }
  };

  const loadLocations = async (routeId) => {
    try {
      const data = await fetchLocations(routeId);
      setLocations(data);
    } catch (err) {
      console.error('Error loading locations', err);
    }
  };

  useEffect(() => {
    loadRoutes();
  }, []);

  useEffect(() => {
    if (selectedRoute) {
      loadLocations(selectedRoute.routeId);
      const interval = setInterval(() => loadLocations(selectedRoute.routeId), 5000);
      return () => clearInterval(interval);
    }
  }, [selectedRoute]);

  const defaultPosition = [28.6139, 77.2090]; // fallback
  const center = locations.length ? [locations[0].lat, locations[0].lng] : defaultPosition;

  return (
    <div className="mt-8 space-y-4">
      <h2 className="text-2xl font-black text-slate-900">Live Track Active Routes</h2>
      <select
        className="p-2 border rounded"
        onChange={(e) => {
          const route = routes.find(r => r.routeId === e.target.value);
          setSelectedRoute(route || null);
        }}
      >
        <option value="">Select a route</option>
        {routes.map((r) => (
          <option key={r.routeId} value={r.routeId}>
            {r.name} ({r.routeId})
          </option>
        ))}
      </select>

      {selectedRoute && (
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
                  <strong>Route ID:</strong> {loc.routeId}<br />
                  <strong>Updated:</strong> {new Date(loc.updatedAt).toLocaleString()}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      )}
    </div>
  );
};

export default LiveRouteMap;
