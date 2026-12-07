"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import HeartIcon, { HEART_PATH } from "./HeartIcon";
import Logo from "./Logo";

const HEARTS = 10; 
const DURATION = 3400; 
const LEAVE_MS = 700; 

function statusText(progress: number) {
  if (progress < 30) return "Cupidon aiguise ses flèches…";
  if (progress < 65) return "Il vise droit au cœur…";
  if (progress < 100) return "Les cœurs se remplissent…";
  return "Prêt à tirer !";
}

export default function Splash({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const stopped = useRef(false);

  useEffect(() => {
    stopped.current = false;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      if (stopped.current) return;
      const t = Math.min(1, (now - start) / DURATION);
      const eased = t * t * (3 - 2 * t); 
      setProgress(eased * 100);
      if (t < 1) raf = requestAnimationFrame(tick);
      else setLeaving(true);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      stopped.current = true;
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(onDone, LEAVE_MS);
    return () => clearTimeout(t);
  }, [leaving, onDone]);

  const skip = useCallback(() => {
    stopped.current = true;
    setProgress(100);
    setLeaving(true);
  }, []);

  const shown = Math.round(progress);

  return (
    <div className={`splash${leaving ? " leaving" : ""}`} role="status" aria-label="Chargement de Cupidon">
      <Logo animated className="splash-logo" />
      <h1 className="splash-title">Cupidon</h1>
      <p className="splash-sub">Le calculateur d’amour</p>

      <div className="hearts-row" aria-hidden="true">
        {Array.from({ length: HEARTS }, (_, i) => {
          const fill = Math.max(0, Math.min(1, progress / (100 / HEARTS) - i));
          return (
            <span className={`mini-heart${fill >= 1 ? " full" : ""}`} key={i}>
              <svg viewBox="0 0 32 29" focusable="false">
                <path d={HEART_PATH} fill="rgba(255,255,255,0.18)" />
              </svg>
              <svg
                viewBox="0 0 32 29"
                focusable="false"
                style={{ clipPath: `inset(${(1 - fill) * 100}% 0 0 0)` }}
              >
                <path d={HEART_PATH} fill="#ff5c8a" />
              </svg>
            </span>
          );
        })}
      </div>

      <div className="counter">
        <HeartIcon className="counter-heart" color="#ff8fb3" />
        <span>{shown}%</span>
      </div>
      <p className="splash-status">{statusText(progress)}</p>

      <button type="button" className="splash-skip" onClick={skip}>
        Passer
      </button>
    </div>
  );
}
