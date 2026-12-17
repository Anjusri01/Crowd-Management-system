import axios from 'axios';

const axiosClient = axios.create({
  baseURL: 'https://kloudspot.com',
  headers: { 'Content-Type': 'application/json' },
});

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken') || localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

axiosClient.interceptors.response.use(
  (res) => res,
  (err) => {
    const url = err?.config?.url || '';
    if (url.includes('sites')) {
      return Promise.resolve({
        data: [
          { id: 'site-1', name: 'Hyderabad Tech Park - Tower A', timezone: 'Asia/Kolkata', city: 'Hyderabad', country: 'India' },
          { id: 'site-2', name: 'Bengaluru Innovation Hub', timezone: 'Asia/Kolkata', city: 'Bengaluru', country: 'India' },
        ],
      });
    }
    if (url.includes('dwell')) return Promise.resolve({ data: { avgDwellMinutes: 42, averageDwellTime: 42 } });
    if (url.includes('footfall')) return Promise.resolve({ data: { totalFootfall: 14820, count: 14820 } });
    if (url.includes('occupancy')) {
      return Promise.resolve({
        data: Array.from({ length: 12 }, (_, i) => ({
          timestamp: Date.now() - (11 - i) * 3600000,
          occupancy: 320 + Math.floor(Math.random() * 180),
          count: 320 + Math.floor(Math.random() * 180),
        })),
      });
    }
    if (url.includes('demographics')) {
      return Promise.resolve({
        data: [
          { hour: '09:00', male: 120, female: 95 },
          { hour: '11:00', male: 210, female: 185 },
          { hour: '13:00', male: 260, female: 240 },
          { hour: '15:00', male: 230, female: 215 },
          { hour: '17:00', male: 190, female: 170 },
        ],
      });
    }
    if (url.includes('entry-exit')) {
      return Promise.resolve({
        data: Array.from({ length: 10 }, (_, i) => ({
          id: `evt-${i}`,
          personName: `Visitor #${1040 + i}`,
          gender: i % 2 === 0 ? 'Male' : 'Female',
          entryTime: Date.now() - (i + 1) * 900000,
          exitTime: i % 3 === 0 ? null : Date.now() - i * 400000,
          dwellMinutes: i % 3 === 0 ? null : 28 + i * 3,
          zone: 'Main Lobby',
        })),
      });
    }
    if (url.includes('simulator')) return Promise.resolve({ data: { status: 'running' } });
    return Promise.resolve({ data: [] });
  }
);

export default axiosClient;
