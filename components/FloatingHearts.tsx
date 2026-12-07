import type { CSSProperties } from "react";
import HeartIcon from "./HeartIcon";

const HEARTS = Array.from({ length: 16 }, (_, i) => ({
  x: (i * 37 + 8) % 96,
  size: 14 + ((i * 7) % 22),
  duration: 11 + ((i * 3) % 9),
  delay: -((i * 1.9) % 12),
  tone: i % 3,
}));

export default function FloatingHearts() {
  return (
    <div className="floating" aria-hidden="true">
      {HEARTS.map((h, i) => (
        <span
          key={i}
          className={`fh tone${h.tone}`}
          style={
            {
              "--x": `${h.x}%`,
              "--s": `${h.size}px`,
              "--t": `${h.duration}s`,
              "--d": `${h.delay}s`,
            } as CSSProperties
          }
        >
          <HeartIcon />
        </span>
      ))}
    </div>
  );
}
