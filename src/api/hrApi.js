import { getApiUrl } from './config';

export const fetchEmployees = async () => {
  const res = await fetch(getApiUrl('/api/hr'));
  if (!res.ok) throw new Error('Failed to fetch employees');
  return await res.json();
};

export const createEmployee = async (employeeData) => {
  const res = await fetch(getApiUrl('/api/hr'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(employeeData)
  });
  if (!res.ok) throw new Error('Failed to create employee');
  return await res.json();
};
