import { useCallback, useState } from 'react';

/** useState persisted to localStorage (demo persistence). Safe if storage is blocked. */
export default function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? initial : JSON.parse(raw);
    } catch {
      return initial;
    }
  });

  const set = useCallback(
    (next) => {
      setValue((prev) => {
        const resolved = typeof next === 'function' ? next(prev) : next;
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
        } catch {
          /* storage unavailable: keep in-memory value */
        }
        return resolved;
      });
    },
    [key]
  );

  return [value, set];
}
