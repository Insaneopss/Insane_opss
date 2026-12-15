import React, { useEffect } from 'react';
import { PageRoute } from '../types';
import { PLATFORMS } from '../data/platforms';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'INSANE SENSI | Free Fire Pro Sensitivity & Headshot Settings',
  '/ios': `INSANE iOS Sensi (₹${PLATFORMS.ios.price}) | Free Fire Sensitivity for iPhone | INSANE SENSI`,
  '/android': `INSANE Android Sensi (₹${PLATFORMS.android.price}) | Free Fire Sensitivity for Android | INSANE SENSI`,
  '/premium': `INSANE Android Sensi (₹${PLATFORMS.android.price}) | Free Fire Sensitivity for Android | INSANE SENSI`,
  '/privacy-policy': 'Privacy Policy | INSANE SENSI',
  '/terms-and-conditions': 'Terms & Conditions | INSANE SENSI',
  '/refund-policy': 'Refund & Cancellation Policy | INSANE SENSI',
  '/disclaimer': 'Disclaimer | INSANE SENSI',
  '/contact': 'Contact Us | INSANE SENSI',
  '/free': 'Free Sensi & Config Download | Free Fire Sensitivity | INSANE SENSI',
};

interface PageTitleProps {
  currentRoute: PageRoute;
}

export const PageTitle: React.FC<PageTitleProps> = ({ currentRoute }) => {
  useEffect(() => {
    const title = ROUTE_TITLES[currentRoute] || '404 - Page Not Found | INSANE SENSI';
    document.title = title;
  }, [currentRoute]);

  return null;
};
