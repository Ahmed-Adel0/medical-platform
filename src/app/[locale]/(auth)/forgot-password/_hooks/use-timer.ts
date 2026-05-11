'use client';

import { useEffect, useRef, useState } from 'react';

interface UseTimerProps {
  initialSeconds: number;
}

const STORAGE_KEY = 'otp_timer_end';

export const useTimer = ({ initialSeconds }: UseTimerProps) => {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const getEndTime = () => {
    if (typeof window === 'undefined') return 0;
    return Number(localStorage.getItem(STORAGE_KEY)) || 0;
  };

  const setEndTime = (time: number) => {
    localStorage.setItem(STORAGE_KEY, String(time));
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const startTimer = () => {
      if (intervalRef.current) clearInterval(intervalRef.current);

      let endTime = getEndTime();
      const now = Date.now();

      if (!endTime || now >= endTime) {
        endTime = now + initialSeconds * 1000;
        setEndTime(endTime);
      }

      const update = () => {
        const remaining = Math.ceil((endTime - Date.now()) / 1000);

        if (remaining <= 0) {
          setTimeLeft(0);
          if (intervalRef.current) clearInterval(intervalRef.current);
          return;
        }

        setTimeLeft(remaining);
      };

      update();
      intervalRef.current = setInterval(update, 1000);
    };

    startTimer();

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [initialSeconds]);

  // 🔥 RESET FIX (IMPORTANT)
  const resetTimer = () => {
    const newEnd = Date.now() + initialSeconds * 1000;
    setEndTime(newEnd);

    setTimeLeft(initialSeconds);

    if (intervalRef.current) clearInterval(intervalRef.current);

    const update = () => {
      const remaining = Math.ceil((newEnd - Date.now()) / 1000);

      if (remaining <= 0) {
        setTimeLeft(0);
        if (intervalRef.current) clearInterval(intervalRef.current);
        return;
      }

      setTimeLeft(remaining);
    };

    update();
    intervalRef.current = setInterval(update, 1000);
  };

  return {
    timeLeft,
    resetTimer,
  };
};
