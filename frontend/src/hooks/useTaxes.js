import { useState, useEffect, useCallback } from 'react';
import { taxService } from '../services/taxService';

const EMPTY_FILTERS = {};

export const useTaxes = (ownerId, filters = EMPTY_FILTERS) => {
  const [taxes, setTaxes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTaxes = useCallback(async () => {
    if (!ownerId) return;
    setLoading(true);
    try {
      const data = await taxService.getAll(ownerId, filters);
      setTaxes(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch taxes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [ownerId, filters]);

  useEffect(() => {
    // This callback starts an async read and updates the hook when it resolves.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchTaxes();
  }, [fetchTaxes]);

  return { taxes, loading, error, refresh: fetchTaxes };
};
