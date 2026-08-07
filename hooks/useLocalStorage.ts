"use client";

import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const savedValue = window.localStorage.getItem(key);
        if (savedValue !== null) setValue(JSON.parse(savedValue) as T);
      } catch (error) {
        console.warn(`Could not read ${key} from localStorage.`, error);
      } finally {
        setIsReady(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [key]);

  useEffect(() => {
    if (!isReady) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Could not save ${key} to localStorage.`, error);
    }
  }, [isReady, key, value]);

  return [value, setValue, isReady] as const;
}
