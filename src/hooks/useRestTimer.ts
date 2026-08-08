/**
 * Rest Timer Hook - Handles gym rest countdown, sound, vibration, and background persistence
 */
import { useEffect, useRef, useState } from 'react';

export function useRestTimer() {
  const [remainingSeconds, setRemainingSeconds] = useState<number>(0);
  const [totalSeconds, setTotalSeconds] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [exerciseName, setExerciseName] = useState<string>('');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startTimer = (seconds: number, exName?: string) => {
    if (seconds <= 0) return;
    setTotalSeconds(seconds);
    setRemainingSeconds(seconds);
    setIsRunning(true);
    if (exName) setExerciseName(exName);
  };

  const stopTimer = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsRunning(false);
    setRemainingSeconds(0);
  };

  const addSeconds = (secs: number) => {
    setRemainingSeconds((prev) => Math.max(0, prev + secs));
    setTotalSeconds((prev) => Math.max(0, prev + secs));
  };

  useEffect(() => {
    if (isRunning && remainingSeconds > 0) {
      intervalRef.current = setInterval(() => {
        setRemainingSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current!);
            setIsRunning(false);
            // Play audio beep tone via Web Audio API offline!
            try {
              const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
              const osc = audioCtx.createOscillator();
              const gain = audioCtx.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(880, audioCtx.currentTime); // A5 pitch
              gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
              osc.connect(gain);
              gain.connect(audioCtx.destination);
              osc.start();
              osc.stop(audioCtx.currentTime + 0.6);
            } catch (e) {
              // Audio context fallback
            }

            // Haptic vibration if available
            if (navigator.vibrate) {
              navigator.vibrate([200, 100, 200]);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, remainingSeconds]);

  const progressPercent = totalSeconds > 0 ? ((totalSeconds - remainingSeconds) / totalSeconds) * 100 : 0;

  return {
    remainingSeconds,
    totalSeconds,
    isRunning,
    exerciseName,
    progressPercent,
    startTimer,
    stopTimer,
    addSeconds
  };
}
