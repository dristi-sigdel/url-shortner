import { useEffect, useState, useCallback } from 'react';
import { listUrls } from '../api/urls.js';

export default function useUrls({ skip = 0, limit = 20, short_key } = {}) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { items: data, total: count } = await listUrls({ skip, limit, short_key });
      setItems(data || []);
      setTotal(Number(count) || 0);
    } catch (e) {
      setError(e?.response?.data?.detail || e.message || 'Failed to fetch URLs');
    } finally {
      setLoading(false);
    }
  }, [skip, limit, short_key]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { items, total, loading, error, refresh: fetchData };
}
