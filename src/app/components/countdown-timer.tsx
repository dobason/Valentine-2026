import React, { useState, useEffect } from 'react';

export const CountdownTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Valentine's Day 2026 or a specific anniversary date
    const targetDate = new Date('2024-07-19T00:00:00');

    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        // If the date has passed, show time since then (Anniversary mode)
        const pastDiff = now.getTime() - targetDate.getTime();
        setTimeLeft({
          days: Math.floor(pastDiff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((pastDiff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((pastDiff / 1000 / 60) % 60),
          seconds: Math.floor((pastDiff / 1000) % 60)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4 justify-center items-center text-pink-600 font-medium">
      <TimeUnit value={timeLeft.days} label="Days" />
      <TimeUnit value={timeLeft.hours} label="Hours" />
      <TimeUnit value={timeLeft.minutes} label="Mins" />
      <TimeUnit value={timeLeft.seconds} label="Secs" />
    </div>
  );
};

const TimeUnit = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center bg-white/40 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/50 shadow-sm min-w-[70px]">
    <span className="text-2xl font-bold">{value}</span>
    <span className="text-[10px] uppercase tracking-wider opacity-70">{label}</span>
  </div>
);
