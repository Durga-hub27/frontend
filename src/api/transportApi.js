// frontend/src/api/transportApi.js

export const fetchRoutes = async () => {
  const response = await fetch('/api/transport/routes');
  if (!response.ok) throw new Error('Failed to fetch routes');
  return await response.json();
};

export const createRoute = async (routeData) => {
  const response = await fetch('/api/transport/routes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(routeData)
  });
  if (!response.ok) throw new Error('Failed to create route');
  return await response.json();
};

// Fetch active routes
export const fetchActiveRoutes = async () => {
  const response = await fetch('/api/transport/activeroutes');
  if (!response.ok) throw new Error('Failed to fetch active routes');
  return await response.json();
};

// Live tracking helpers
export const fetchLocations = async (routeId = null) => {
  let url = '/api/transport/locations';
  if (routeId) url += `?routeId=${routeId}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch locations');
  return await res.json();
};

export const postLocation = async (locationData) => {
  const res = await fetch('/api/transport/locations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(locationData)
  });
  if (!res.ok) throw new Error('Failed to post location');
  return await res.json();
};
