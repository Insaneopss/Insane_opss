import React from 'react';
import { CHRISTMAS } from '../data/christmas';
import { PLATFORMS } from '../data/platforms';

// Scrolling "LED display" style offer strip, stuck to the very top of the site.
export const ChristmasBanner: React.FC = () => {
  if (!CHRISTMAS.ENABLED) return null;

  const items = [
    `🎄 ${CHRISTMAS.BANNER_TEXT}`,
    `🎁 FLAT ₹${CHRISTMAS.DISCOUNT} OFF`,
    `🍎 iOS SENSI ₹${PLATFORMS.ios.price}`,
    `🤖 ANDROID SENSI ₹${PLATFORMS.android.price}`,
    '⏳ LIMITED TIME OFFER',
    '❄️ HO HO HO!',
  ];

  const Row = ({ hidden }: { hidden?: boolean }) => (
    <div className="xmas-marquee-row" aria-hidden={hidden}>
      {items.map((t, i) => (
        <span key={i} className="xmas-marquee-item">
          {t}
          <span className="xmas-dot">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="xmas-banner" role="status" aria-label={`Christmas sale: flat ₹${CHRISTMAS.DISCOUNT} off`}>
      <div className="xmas-marquee-track">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
};
