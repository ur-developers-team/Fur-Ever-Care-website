import { useState, useEffect } from 'react';

export function useGeolocation() {
  const [locationText, setLocationText] = useState('Detecting location...');
  const [currentTime, setCurrentTime] = useState('');
  const [isAvailable, setIsAvailable] = useState(true);

  // Live Clock (1 second interval)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const dateStr = now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
      setCurrentTime(`${dateStr} • ${timeStr}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // HTML5 Geolocation
  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationText('Location unavailable');
      setIsAvailable(false);
      return;
    }

    const handleSuccess = (position) => {
      const { latitude, longitude } = position.coords;
      // Reverse geocoding or coordinate formatting
      // We can use a lightweight free reverse geocode or clear coordinate tag
      fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10`, {
        headers: { 'Accept-Language': 'en' }
      })
        .then(res => {
          if (!res.ok) throw new Error('Geocoding service unavailable');
          return res.json();
        })
        .then(data => {
          const city = data.address?.city || data.address?.town || data.address?.state_district || data.address?.state || 'Local Care Region';
          const country = data.address?.country_code?.toUpperCase() || '';
          setLocationText(`${city}${country ? `, ${country}` : ''}`);
          setIsAvailable(true);
        })
        .catch(() => {
          // Fallback to formatted lat/lon
          setLocationText(`${latitude.toFixed(2)}°N, ${longitude.toFixed(2)}°E`);
          setIsAvailable(true);
        });
    };

    const handleError = (error) => {
      console.warn('[Geolocation Notice]', error.message);
      setLocationText('Location unavailable');
      setIsAvailable(false);
    };

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError, {
      timeout: 7000,
      maximumAge: 60000,
      enableHighAccuracy: false
    });
  }, []);

  return { locationText, currentTime, isAvailable };
}
