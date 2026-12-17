import { useState, useEffect } from "react";

const API_URL =
  "https://lldev.thespacedevs.com/2.2.0/launch/previous/?limit=20&offset=0";

function useLaunches() {
  const [launches, setLaunches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchLaunches() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!cancelled) {
          setLaunches(data.results);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchLaunches();

    return () => {
      cancelled = true;
    };
  }, []);

  return { launches, loading, error };
}

export default useLaunches;
