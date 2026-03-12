import { useState, useEffect, useCallback } from "react";
import { getWorkItems } from "../api/workItemApi";

export function useWorkItems(filters) {
  const [items, setItems]     = useState([]);
  const [total, setTotal]     = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError]     = useState(null);
  const [page, setPage]       = useState(1);
  const LIMIT = 10;

  const fetchFresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    setPage(1);
    try {
      const res = await getWorkItems({ ...filters, page: 1, limit: LIMIT });
      setItems(res.data.items);
      setTotal(res.data.total);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  const loadMore = async () => {
    const nextPage = page + 1;
    setLoadingMore(true);
    try {
      const res = await getWorkItems({ ...filters, page: nextPage, limit: LIMIT });
      setItems((prev) => [...prev, ...res.data.items]);
      setPage(nextPage);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingMore(false);
    }
  };

  useEffect(() => { fetchFresh(); }, [fetchFresh]);

  const hasMore = items.length < total;

  return { items, total, loading, loadingMore, error, hasMore, refetch: fetchFresh, loadMore };
}
