"use client";

import { useState, useEffect } from "react";

/**
 * A hook that syncs state with localStorage.
 * Falls back gracefully if localStorage is unavailable (SSR, private mode).
 *
 * @param key - The localStorage key
 * @param initialValue - The default value if the key doesn't exist
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(initialValue);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item !== null) {
        setStoredValue(JSON.parse(item) as T);
      }
    } catch {
      // localStorage unavailable or JSON parse error — use initial value
    }
  }, [key]);

  const setValue = (value: T | ((prev: T) => T)) => {
    try {
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch {
      // localStorage write failed — state still updated in memory
    }
  };

  const removeValue = () => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch {
      // ignore
    }
  };

  return [storedValue, setValue, removeValue] as const;
}
