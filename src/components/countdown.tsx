"use client";

import { useEffect, useState } from "react";

type CountdownProps = {
  endTime: string | number | Date;
};

function getRemaining(endTime: CountdownProps["endTime"]) {
  const end = new Date(endTime).getTime();
  if (!Number.isFinite(end)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const remaining = Math.max(0, end - Date.now());
  const totalSeconds = Math.floor(remaining / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

export function Countdown({ endTime }: CountdownProps) {
  const [remaining, setRemaining] = useState(() => getRemaining(endTime));

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRemaining(getRemaining(endTime));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [endTime]);

  const units = [
    ["Days", remaining.days],
    ["Hours", remaining.hours],
    ["Minutes", remaining.minutes],
    ["Seconds", remaining.seconds],
  ] as const;

  return (
    <div className="flex gap-5 sm:gap-8" role="timer" aria-live="off">
      {units.map(([label, value]) => (
        <div key={label} className="min-w-12">
          <p className="font-heading text-2xl tabular-nums sm:text-3xl">
            {String(value).padStart(2, "0")}
          </p>
          <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.16em]" style={{ color: "var(--secondary)" }}>
            {label}
          </p>
        </div>
      ))}
    </div>
  );
}
