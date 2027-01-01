import { useState, useEffect, useCallback } from 'react';
import { billService } from '../services/billService';

const EMPTY_FILTERS = {};

export const useBills = (ownerId, filters = EMPTY_FILTERS) => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBills = useCallback(async () => {
    if (!ownerId) return;
    setLoading(true);
    try {
      const data = await billService.getAll(ownerId, filters);
      setBills(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch bills');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [ownerId, filters]);

  useEffect(() => {
    // This callback starts an async read and updates the hook when it resolves.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchBills();
  }, [fetchBills]);

  return { bills, loading, error, refresh: fetchBills };
};
