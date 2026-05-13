// frontend/src/api/hostelApi.js
import { getApiUrl } from './config';

export const fetchRooms = async () => {
  const res = await fetch(getApiUrl('/api/hostel/rooms'));
  if (!res.ok) throw new Error('Failed to fetch rooms');
  return await res.json();
};

export const allocateRoom = async (data) => {
  const res = await fetch(getApiUrl('/api/hostel/allocate'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || 'Allocation failed');
  }
  return await res.json();
};
