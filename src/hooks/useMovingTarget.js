import { useCallback, useEffect, useMemo, useState } from 'react';

const randomPosition = (min, max) => ({
  top: Math.random() * (max - min) + min,
  left: Math.random() * (max - min) + min,
});

export function useMovingTarget({ interval = 1200, bounds = { min: 15, max: 85 } } = {}) {
  const min = bounds?.min ?? 15;
  const max = bounds?.max ?? 85;
  const [position, setPosition] = useState(() => randomPosition(min, max));
  const [frozenPosition, setFrozenPosition] = useState(null);
  const [isLocked, setIsLocked] = useState(false);

  useEffect(() => {
    if (isLocked) return undefined;

    const id = window.setInterval(() => {
      setPosition(randomPosition(min, max));
    }, interval);

    return () => window.clearInterval(id);
  }, [interval, min, max, isLocked]);

  const lock = useCallback(() => {
    setIsLocked(true);
    setFrozenPosition((current) => current ?? position);
    return position;
  }, [position]);

  const reset = useCallback(() => {
    const nextPosition = randomPosition(min, max);
    setPosition(nextPosition);
    setFrozenPosition(null);
    setIsLocked(false);
    return nextPosition;
  }, [min, max]);

  return useMemo(
    () => ({
      position: frozenPosition ?? position,
      isLocked,
      lock,
      reset,
    }),
    [frozenPosition, position, isLocked, lock, reset]
  );
}

