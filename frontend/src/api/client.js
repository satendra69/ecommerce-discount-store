import axios from 'axios';


 // Node API base URL.
 // If backend is running on a different host/port, update VITE_API_BASE in .env
 
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:3000',
  timeout: 15000,
});

export async function healthCheck() {
  const res = await api.get('/health');
  return res.data;
}
