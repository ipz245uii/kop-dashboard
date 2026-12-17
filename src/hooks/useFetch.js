import { useState, useEffect } from "react";

// збираємо url: адреса + параметри
// пусті параметри пропускаємо
function buildUrl(baseUrl, params) {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== "" && value !== null && value !== undefined) {
      query.set(key, value);
    }
  });

  const queryString = query.toString();
  return queryString ? `${baseUrl}?${queryString}` : baseUrl;
}

// хук для запитів, повертає { data, loading, error }
function useFetch(baseUrl, params = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // в залежності кладемо рядок url, бо об'єкт params щоразу новий
  const url = buildUrl(baseUrl, params);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        // якщо запит скасували самі — це не помилка
        if (err.name === "AbortError") return;
        setError(err.message);
        setLoading(false);
      });

    // скасовуємо запит, коли url змінився або компонент зник
    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}

export default useFetch;
