import React, { useState, useEffect, lazy, Suspense } from 'react';
import { PageRoute } from './types';
import { AnimatePresence, motion } from 'motion/react';
import { CyberBackground } from './components/CyberBackground';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BuyModal } from './components/BuyModal';
import { PageTitle } from './components/PageTitle';
import { LEGAL_ROUTES } from './data/legalRoutes';
import { PLATFORMS } from './data/platforms';
import { CHRISTMAS } from './data/christmas';
import { ChristmasBanner } from './components/ChristmasBanner';
import { ChristmasSnow } from './components/ChristmasSnow';

// Pages
import { Home } from './pages/Home';
const Free = lazy(() => import('./pages/Free').then((m) => ({ default: m.Free })));
const PlatformSensi = lazy(() => import('./pages/PlatformSensi').then((m) => ({ default: m.PlatformSensi })));
const Legal = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Legal })));
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>('/');
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);

  // Tell the static splash (index.html) that the app is ready
  useEffect(() => {
    const hide = () => (window as unknown as { __hideSplash?: () => void }).__hideSplash?.();
    // wait for the first painted frame, then hide (rAF can be paused on iOS, so also use a timeout)
    const t = window.setTimeout(hide, 600);
    requestAnimationFrame(() => requestAnimationFrame(hide));
    return () => window.clearTimeout(t);
  }, []);

  // Initialize route from current path or popstate
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname as PageRoute;
      const validRoutes: PageRoute[] = [
        '/',
        '/premium',
        '/free',
        '/ios',
        '/android',
        '/privacy-policy',
        '/terms-and-conditions',
        '/refund-policy',
        '/disclaimer',
        '/contact',
      ];
      if (validRoutes.includes(path)) {
        setCurrentRoute(path);
      } else {
        setCurrentRoute(path);
      }
      window.scrollTo(0, 0);
    };

    handlePopState();
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (route: PageRoute) => {
    setCurrentRoute(route);
    try {
      window.history.pushState({}, '', route);
    } catch {
      // In restricted iframe environments
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBuyModal = () => {
    setIsBuyModalOpen(true);
  };

  const renderActivePage = () => {
    switch (currentRoute) {
      case '/':
        return <Home onNavigate={navigateTo} onOpenBuyModal={handleOpenBuyModal} />;
      case '/ios':
        return <PlatformSensi platform="ios" onNavigate={navigateTo} />;
      case '/android':
      case '/premium':
        return <PlatformSensi platform="android" onNavigate={navigateTo} />;
      case '/free':
        return <Free onNavigate={navigateTo} onOpenBuyModal={handleOpenBuyModal} />;
      default:
        if (LEGAL_ROUTES[currentRoute]) {
          return <Legal kind={LEGAL_ROUTES[currentRoute]} onNavigate={navigateTo} />;
        }
        return <NotFound onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary selection:text-white overflow-x-hidden bg-[#0a0a0f] relative">
      {/* Dynamic SEO Titles */}
      <PageTitle currentRoute={currentRoute} />

      {/* Cyber Ambient Glowing Lights */}
      {!CHRISTMAS.ENABLED && <CyberBackground />}

      {/* Christmas snowfall */}
      <ChristmasSnow />

      {/* Sticky top: Christmas offer marquee + Header Navigation */}
      <div className="sticky top-0 z-50">
        <ChristmasBanner />
        <Navbar currentRoute={currentRoute} onNavigate={navigateTo} />
      </div>

      {/* Main Content with Route Transitions */}
      <main className="flex-grow relative z-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentRoute}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Suspense fallback={<div className="min-h-[60vh]" />}>{renderActivePage()}</Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Direct Buy Modal */}
      <BuyModal
        isOpen={isBuyModalOpen}
        onClose={() => setIsBuyModalOpen(false)}
        title="PREMIUM SENSI PACK"
        price={`₹${PLATFORMS.android.price}`}
        originalPrice="₹999"
        theme="premium"
      />

      {/* Global Footer */}
      {CHRISTMAS.ENABLED && <div className="xmas-hills" aria-hidden="true" />}
      <Footer onNavigate={navigateTo} />
    </div>
  );
}
