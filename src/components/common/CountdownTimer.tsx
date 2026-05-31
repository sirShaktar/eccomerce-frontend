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
    <div className="flex items-center gap-3">
      <div className="flex flex-col items-center">
        <span className="bg-[#050816] border border-white/5 text-white px-2.5 py-1 rounded-lg font-mono text-xs font-black min-w-[28px] text-center shadow-inner shadow-black/40">
          {pad(timeLeft.hours)}
        </span>
        <span className="text-[8px] text-gray-500 font-extrabold mt-0.5 uppercase tracking-wider">Hours</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="bg-[#050816] border border-white/5 text-white px-2.5 py-1 rounded-lg font-mono text-xs font-black min-w-[28px] text-center shadow-inner shadow-black/40">
          {pad(timeLeft.minutes)}
        </span>
        <span className="text-[8px] text-gray-500 font-extrabold mt-0.5 uppercase tracking-wider">Mins</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="bg-[#050816] border border-white/5 text-white px-2.5 py-1 rounded-lg font-mono text-xs font-black min-w-[28px] text-center shadow-inner shadow-black/40">
          {pad(timeLeft.seconds)}
        </span>
        <span className="text-[8px] text-gray-500 font-extrabold mt-0.5 uppercase tracking-wider">Secs</span>
      </div>
    </div>
  );
};

export default CountdownTimer;
