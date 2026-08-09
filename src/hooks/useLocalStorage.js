import { useState } from "react";

function readStoredValue(key, fallbackValue) {
  if (typeof window === "undefined") {
    return fallbackValue;
  }

  const storedValue = window.localStorage.getItem(key);

  if (!storedValue) {
    return fallbackValue;
  }

  try {
    return JSON.parse(storedValue);
  } catch {
    return fallbackValue;
  }
}

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readStoredValue(key, initialValue));

  function updateValue(nextValue) {
    setValue((currentValue) => {
      const resolvedValue =
        typeof nextValue === "function" ? nextValue(currentValue) : nextValue;

      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(resolvedValue));
      }

      return resolvedValue;
    });
  }

  return [value, updateValue];
}

export default useLocalStorage;
