// frontend/src/api/inventoryApi.js
import { getApiUrl } from './config';

export const fetchAssets = async () => {
  const res = await fetch(getApiUrl('/api/inventory'));
  if (!res.ok) throw new Error('Failed to fetch assets');
  return await res.json();
};

export const createAsset = async (assetData) => {
  const res = await fetch(getApiUrl('/api/inventory'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(assetData)
  });
  if (!res.ok) throw new Error('Failed to create asset');
  return await res.json();
};
