import { useCallback, useState } from "react";

const PREFIX = "urlminify-";

export const readPreference = (key, fallback) => {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
};

// Like useState, but the value is remembered in localStorage on this device
export default function usePreference(key, fallback) {
  const [value, setValue] = useState(() => readPreference(key, fallback));

  const update = useCallback(
    (next) => {
      setValue(next);
      try {
        localStorage.setItem(PREFIX + key, JSON.stringify(next));
      } catch {
        /* storage unavailable: the choice lasts for this visit only */
      }
    },
    [key]
  );

  return [value, update];
}