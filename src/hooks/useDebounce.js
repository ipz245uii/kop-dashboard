import { useState, useEffect } from "react";

// повертає value із затримкою (delay мс)
function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    // чекаємо delay і тільки тоді оновлюємо значення
    const timer = setTimeout(() => setDebounced(value), delay);

    // якщо value змінилось раніше — старий таймер скасовуємо
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}

export default useDebounce;
