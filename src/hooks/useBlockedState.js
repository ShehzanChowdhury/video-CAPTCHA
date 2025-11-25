import { useEffect, useState } from "react";
import { BLOCKED_STORAGE_KEY } from "../constants";

export function useBlockedState(storageKey = BLOCKED_STORAGE_KEY) {
  const [isBlocked, setIsBlocked] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const persistedValue = window.localStorage.getItem(storageKey);
    if (persistedValue === "true") {
      setIsBlocked(true);
    }
    setHasLoaded(true);
  }, [storageKey]);

  useEffect(() => {
    if (!hasLoaded || typeof window === "undefined") return;
    if (isBlocked) {
      window.localStorage.setItem(storageKey, "true");
    } else {
      window.localStorage.removeItem(storageKey);
    }
  }, [isBlocked, hasLoaded, storageKey]);

  return {
    isBlocked,
    setIsBlocked,
    hasLoadedBlockedState: hasLoaded,
  };
}
