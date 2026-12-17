import { useEffect, useState, useCallback } from 'react';

export const useSocket = () => {
  const [alerts, setAlerts] = useState([
    {
      id: 'alert-1',
      severity: 'high',
      title: 'High Occupancy Threshold',
      zone: 'Main Atrium - Zone A',
      message: 'Crowd density exceeded 85% capacity.',
      timestamp: Date.now() - 180000,
    },
    {
      id: 'alert-2',
      severity: 'medium',
      title: 'Dwell Time Spike',
      zone: 'Security Gate 2',
      message: 'Average queue dwell time above 18 mins.',
      timestamp: Date.now() - 600000,
    },
  ]);
  const [liveOccupancy, setLiveOccupancy] = useState(428);
  const [isConnected] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setLiveOccupancy((prev) => Math.max(200, prev + Math.floor(Math.random() * 9) - 4));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const clearAlerts = useCallback(() => setAlerts([]), []);

  return { alerts, liveOccupancy, isConnected, clearAlerts };
};

export default useSocket;
