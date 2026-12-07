"use client";

import { useEffect, useId, useState, type CSSProperties } from "react";
import { HEART_PATH } from "./HeartIcon";

const DURATION = 1700;

const BURST = Array.from({ length: 14 }, (_, i) => ({
  dx: ((i % 7) - 3) * 26 + (i % 2 === 0 ? 8 : -8),
  delay: i * 0.09,
  size: 12 + ((i * 5) % 14),
}));

export default function HeartMeter({ percent }: { percent: number }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const clipId = `meter-clip-${uid}`;
  const [value, setValue] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      setValue(percent * (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [percent]);

  const level = Math.max(0, Math.min(100, value));

  return (
    <div className="meter">
      <svg viewBox="0 0 32 29" className="meter-heart" role="img" aria-label={`${percent} pour cent`}>
        <defs>
          <clipPath id={clipId}>
            <rect x="0" y={29 - (29 * level) / 100} width="32" height="29" />
          </clipPath>
        </defs>
        <path d={HEART_PATH} fill="rgba(255,255,255,0.28)" />
        <path d={HEART_PATH} fill="#ffffff" clipPath={`url(#${clipId})`} />
      </svg>

      <div className="percent">
        {Math.round(value)}
        <span>%</span>
      </div>

      {percent >= 50 && (
        <div className="burst" aria-hidden="true">
          {BURST.map((b, i) => (
            <span
              key={i}
              style={
                {
                  "--dx": `${b.dx}px`,
                  "--delay": `${1 + b.delay}s`,
                  "--size": `${b.size}px`,
                } as CSSProperties
              }
            >
              <svg viewBox="0 0 32 29" focusable="false">
                <path d={HEART_PATH} fill="currentColor" />
              </svg>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
