import { useEffect, useState } from "react";

// State that stays in sync with a localStorage key.
// Reads the stored value on init (falling back to `initialValue` when the key
// is missing or the stored JSON is invalid) and persists it on every change.
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore write errors (e.g. storage full or unavailable)
    }
  }, [key, value]);

  return [value, setValue];
}
