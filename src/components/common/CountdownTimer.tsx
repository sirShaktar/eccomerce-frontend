import { useState, useEffect, useMemo } from 'react';

interface CountdownTimerProps {
  endTime?: Date;
}

const CountdownTimer = ({ endTime }: CountdownTimerProps) => {
  const target = useMemo(
    () => endTime ?? new Date(Date.now() + 2 * 3600000 + 45 * 60000 + 18 * 1000),
    [endTime]
  );

  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, target.getTime() - Date.now());
      setTimeLeft({
        hours: Math.floor(diff / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="flex items-center gap-1">
      <span className="bg-[#0f172a] text-white px-2 py-1 rounded-md font-mono text-sm">{pad(timeLeft.hours)}</span>
      <span className="text-muted">:</span>
      <span className="bg-[#0f172a] text-white px-2 py-1 rounded-md font-mono text-sm">{pad(timeLeft.minutes)}</span>
      <span className="text-muted">:</span>
      <span className="bg-[#0f172a] text-white px-2 py-1 rounded-md font-mono text-sm">{pad(timeLeft.seconds)}</span>
    </div>
  );
};

export default CountdownTimer;
