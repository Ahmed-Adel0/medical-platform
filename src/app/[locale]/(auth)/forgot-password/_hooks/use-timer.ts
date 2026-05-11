'use client';

import { useEffect, useRef, useState } from 'react';

interface InitialSeconds {
  initialSeconds: number;
}

const STORAGE_KEY = 'timer';

export const useTimer = ({ initialSeconds }: InitialSeconds) => {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);

  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const savedStartTime = Number(localStorage.getItem(STORAGE_KEY));

    const startTime = savedStartTime || Date.now();

    startTimeRef.current = startTime;

    localStorage.setItem(STORAGE_KEY, startTime.toString());

    const updateTimer = () => {
      if (!startTimeRef.current) return;

      const pastTime = Math.floor((Date.now() - startTimeRef.current) / 1000);

      const newTime = initialSeconds - pastTime;

      if (newTime <= 0) {
        setTimeLeft(0);
        return;
      }

      setTimeLeft(newTime);
    };

    updateTimer();

    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [initialSeconds]);

  // Reset timer
  const resetTimer = () => {
    const newStartTime = Date.now();

    startTimeRef.current = newStartTime;

    localStorage.setItem(STORAGE_KEY, newStartTime.toString());

    setTimeLeft(initialSeconds);
  };

  return {
    timeLeft,
    resetTimer,
  };
};
