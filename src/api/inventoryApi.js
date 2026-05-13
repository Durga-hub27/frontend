// frontend/src/api/inventoryApi.js

export const fetchAssets = async () => {
  const res = await fetch('/api/inventory/assets');
  if (!res.ok) throw new Error('Failed to fetch assets');
  return await res.json();
};

export const createAsset = async (assetData) => {
  const res = await fetch('/api/inventory/assets', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(assetData)
  });
  if (!res.ok) throw new Error('Failed to create asset');
  return await res.json();
};
