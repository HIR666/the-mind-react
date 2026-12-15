import { useEffect, useState } from 'react';
import { fetchMenu } from '../services/menu';
import type { MenuResponse } from '../types/menu';

const staleAfter = 60_000;
export function useMenu() {
  const [data, setData] = useState<MenuResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    let controller: AbortController | undefined;
    let lastAttempt = 0;
    let inFlight = false;
    const load = async () => {
      if (inFlight) return;
      controller = new AbortController();
      const signal = controller.signal;
      inFlight = true;
      lastAttempt = Date.now();
      setLoading(true);
      setFailed(false);
      try {
        const result = await fetchMenu(signal);
        if (!signal.aborted) setData(result);
      } catch {
        if (!signal.aborted) { setFailed(true); setData(null); }
      } finally {
        if (!signal.aborted) { inFlight = false; setLoading(false); }
      }
    };
    const refresh = () => {
      if (document.visibilityState === 'visible' && Date.now() - lastAttempt >= staleAfter) void load();
    };
    void load();
    window.addEventListener('focus', refresh);
    window.addEventListener('pageshow', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      controller?.abort();
      window.removeEventListener('focus', refresh);
      window.removeEventListener('pageshow', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [revision]);
  return { data, loading, failed, retry: () => setRevision(value => value + 1) };
}
