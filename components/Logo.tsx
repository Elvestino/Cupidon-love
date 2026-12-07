import { useId } from "react";

const WING_D =
  "M86 104 C70 70 34 52 8 62 C22 66 28 74 30 82 C18 82 10 88 6 98 C20 98 30 104 36 112 C26 114 20 122 20 132 C40 132 62 124 88 124 Z";
const FEATHERS_D = "M40 90 C56 96 70 104 84 112 M34 108 C52 112 68 116 84 120";

function Wing({ fill }: { fill: string }) {
  return (
    <g className="wing">
      <path d={WING_D} fill={fill} stroke="#ee8bb0" strokeWidth={2} strokeLinejoin="round" />
      <path d={FEATHERS_D} fill="none" stroke="#ee8bb0" strokeWidth={1.6} strokeLinecap="round" />
    </g>
  );
}

interface LogoProps {
  className?: string;
  animated?: boolean;
  title?: string;
}

export default function Logo({ className = "", animated = false, title = "Cupidon" }: LogoProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const gHeart = `g-heart-${uid}`;
  const gWing = `g-wing-${uid}`;
  const gGold = `g-gold-${uid}`;

  return (
    <svg
      viewBox="0 0 240 200"
      className={`logo${animated ? " logo-animated" : ""} ${className}`.trim()}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id={gHeart} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff6b9a" />
          <stop offset="1" stopColor="#c9184a" />
        </linearGradient>
        <linearGradient id={gWing} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ffc2d6" />
        </linearGradient>
        <linearGradient id={gGold} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#f4a300" />
          <stop offset="1" stopColor="#ffd86b" />
        </linearGradient>
      </defs>

      <Wing fill={`url(#${gWing})`} />
      <g transform="translate(240 0) scale(-1 1)">
        <Wing fill={`url(#${gWing})`} />
      </g>

      <g className="beat">
        <g className="arrow">
          <line x1="56" y1="164" x2="165" y2="63.4" stroke="#d98c00" strokeWidth={7} strokeLinecap="round" />
        </g>

        <path
          d="M120 176 C58 130 52 82 84 62 C102 51 117 61 120 78 C123 61 138 51 156 62 C188 82 182 130 120 176 Z"
          fill={`url(#${gHeart})`}
        />
        <path
          d="M84 70 C94 62 106 64 111 74"
          fill="none"
          stroke="#ffffff"
          strokeOpacity={0.55}
          strokeWidth={5}
          strokeLinecap="round"
        />

        <g className="arrow">
          <line x1="56" y1="164" x2="80" y2="141.8" stroke={`url(#${gGold})`} strokeWidth={7} strokeLinecap="round" />
          <line x1="157" y1="71" x2="179" y2="49.6" stroke={`url(#${gGold})`} strokeWidth={7} strokeLinecap="round" />
          <polygon
            points="197,33 186.8,56.6 173.1,41.4"
            fill="#f4a300"
            stroke="#d98c00"
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <polygon
            points="58.9,161.3 69.2,151.8 70.8,165.3 60.5,174.8"
            fill="#ff8fb3"
            stroke="#c9184a"
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <polygon
            points="58.9,161.3 69.2,151.8 55.8,149.1 45.5,158.6"
            fill="#ff8fb3"
            stroke="#c9184a"
            strokeWidth={2}
            strokeLinejoin="round"
          />
        </g>
      </g>

      <path
        className="sparkle"
        d="M120 22 L122.5 29.5 L130 32 L122.5 34.5 L120 42 L117.5 34.5 L110 32 L117.5 29.5 Z"
        fill="#ffd86b"
      />
      <path
        className="sparkle s2"
        d="M48 30 L49.6 34.4 L54 36 L49.6 37.6 L48 42 L46.4 37.6 L42 36 L46.4 34.4 Z"
        fill="#ffffff"
        fillOpacity={0.9}
      />
      <path
        className="sparkle s3"
        d="M200 24 L201.6 28.4 L206 30 L201.6 31.6 L200 36 L198.4 31.6 L194 30 L198.4 28.4 Z"
        fill="#ffffff"
        fillOpacity={0.9}
      />
    </svg>
  );
}
