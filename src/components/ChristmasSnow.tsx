import React, { useMemo } from 'react';
import { CHRISTMAS } from '../data/christmas';

// Light CSS-only snowfall (transform animation only, no JS loop) -> smooth on iPhone, PC and low-end Android.
export const ChristmasSnow: React.FC = () => {
  const flakes = useMemo(() => {
    const small = typeof window !== 'undefined' && window.innerWidth < 700;
    const n = small ? 30 : 55;
    return Array.from({ length: n }, (_, i) => {
      const r = (k: number) => {
        const x = Math.sin((i + 1) * 9301 + k * 49297) * 233280;
        return x - Math.floor(x);
      };
      return {
        left: r(1) * 100,
        size: 8 + r(2) * 12,
        dur: 9 + r(3) * 10,
        delay: -r(4) * 18,
        drift: (r(5) - 0.5) * 80,
        op: 0.45 + r(6) * 0.5,
      };
    });
  }, []);

  if (!CHRISTMAS.ENABLED) return null;

  return (
    <>
    <div className="xmas-bg" aria-hidden="true" />
    <div className="xmas-snow" aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="xmas-flake"
          style={{
            left: `${f.left}%`,
            fontSize: `${f.size}px`,
            opacity: f.op,
            animationDuration: `${f.dur}s`,
            animationDelay: `${f.delay}s`,
            ['--drift' as string]: `${f.drift}px`,
          }}
        >
          {i % 3 === 0 ? '•' : '❄'}
        </span>
      ))}
    </div>
    </>
  );
};
