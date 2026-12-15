import React from 'react';

const ORN: [number, number, string][] = [
  [40, 44, '#ff2d3d'], [60, 48, '#ffd34d'], [34, 74, '#18b8ff'], [52, 70, '#ff2d3d'], [68, 76, '#ffd34d'],
  [24, 104, '#ffd34d'], [46, 100, '#18b8ff'], [64, 102, '#ff2d3d'], [78, 108, '#22c55e'],
];

// Decorative Christmas tree with glowing star and twinkling ornaments (pure SVG + CSS).
export const ChristmasTree: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 140" aria-hidden="true">
    <defs>
      <linearGradient id="xg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2fd36b" />
        <stop offset="1" stopColor="#0a5a28" />
      </linearGradient>
    </defs>
    <rect x="43" y="118" width="14" height="18" rx="2" fill="#6b3b1a" />
    <polygon points="50,14 24,54 76,54" fill="url(#xg)" />
    <polygon points="50,36 17,86 83,86" fill="url(#xg)" />
    <polygon points="50,62 9,120 91,120" fill="url(#xg)" />
    <path d="M30 52 Q50 62 70 52 M24 84 Q50 96 76 84 M16 118 Q50 132 84 118" fill="none" stroke="#ffd34d" strokeWidth="1.6" strokeDasharray="3 3" />
    {ORN.map(([x, y, c], i) => (
      <circle key={i} cx={x} cy={y} r="3.4" fill={c} className="xmas-orn" style={{ animationDelay: `${i * 0.3}s` }} />
    ))}
    <polygon className="xmas-star" fill="#ffd34d" points="50,0 53,9 62,9 55,15 58,24 50,18 42,24 45,15 38,9 47,9" />
  </svg>
);
