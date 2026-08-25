import { useState, useEffect } from 'react';

const dataCache = new Map();

export function useData(filename) {
  const [data, setData] = useState(() => dataCache.get(filename) || null);
  const [loading, setLoading] = useState(!dataCache.has(filename));
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    if (dataCache.has(filename)) {
      setData(dataCache.get(filename));
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const fetchPath = filename.startsWith('/') ? filename : `/data/${filename}`;

    fetch(fetchPath)
      .then(res => {
        if (!res.ok) {
          throw new Error(`Failed to load ${filename}: HTTP status ${res.status}`);
        }
        return res.json();
      })
      .then(jsonData => {
        if (isMounted) {
          dataCache.set(filename, jsonData);
          setData(jsonData);
          setLoading(false);
        }
      })
      .catch(err => {
        if (isMounted) {
          console.error(`[useData Error] ${filename}:`, err);
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [filename]);

  return { data, loading, error };
}
