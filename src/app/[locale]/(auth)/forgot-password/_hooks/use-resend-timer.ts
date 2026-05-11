'use client';

import { useEffect, useState, useCallback, useRef } from 'react';

const STORAGE_KEY = 'otp_expires_at';
const OTP_DURATION = 30;

export function useResendTimer() {
  const getInitialTime = () => {
    if (typeof window === 'undefined') return 0;

    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) return 0;

    const expiresAt = Number(raw);

    if (Number.isNaN(expiresAt)) return 0;

    return Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000));
  };

  const [timeLeft, setTimeLeft] = useState<number>(getInitialTime);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const tick = useCallback(() => {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      setTimeLeft(0);
      return;
    }

    const expiresAt = Number(raw);

    const seconds = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000));

    setTimeLeft(seconds);

    if (seconds === 0) {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(tick, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [tick]);

  const startTimer = useCallback(() => {
    const expiresAt = Date.now() + OTP_DURATION * 1000;

    localStorage.setItem(STORAGE_KEY, String(expiresAt));

    setTimeLeft(OTP_DURATION);
  }, []);

  const clearTimer = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);

    setTimeLeft(0);
  }, []);

  return {
    timeLeft,
    canResend: timeLeft === 0,
    startTimer,
    clearTimer,
  };
}
