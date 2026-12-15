import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import { PageRoute } from '../types';
import { CHRISTMAS } from '../data/christmas';
import { PLATFORMS } from '../data/platforms';
import { ChristmasTree } from '../components/ChristmasTree';

const xc = CHRISTMAS.ENABLED ? 'xmas-card' : '';

const HUD_CODE_URL =
  'https://docs.google.com/document/d/1Od3XqGMd1AYYSc0IlNmBMfCeEf5OFjfFab-dAEAq3Rs/edit?usp=drivesdk';

interface HomeProps {
  onNavigate: (route: PageRoute) => void;
  onOpenBuyModal?: () => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  useEffect(() => {
    document.body.classList.add('home-page');
    return () => {
      document.body.classList.remove('home-page');
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-5xl mx-auto px-4 py-6 md:py-8 space-y-6"
    >
      {/* Christmas offer hero */}
      {CHRISTMAS.ENABLED && (
        <div className="xmas-hero xmas-hero-big">
          <ChristmasTree className="xmas-tree xmas-tree-l" />
          <ChristmasTree className="xmas-tree xmas-tree-r" />
          <span className="xmas-chip">🎄 {CHRISTMAS.BANNER_TEXT} 🎄</span>
          <h2 className="xmas-title">Merry <span>Christmas</span></h2>
          <div className="xmas-offer">🎁 FLAT ₹{CHRISTMAS.DISCOUNT} OFF ON ALL SENSI 🎁</div>
          <p className="xmas-prices">
            iOS <b className="text-white">₹{PLATFORMS.ios.price}</b> <s className="opacity-60">₹{PLATFORMS.ios.regularPrice}</s>
            {'  •  '}
            Android <b className="text-white">₹{PLATFORMS.android.price}</b> <s className="opacity-60">₹{PLATFORMS.android.regularPrice}</s>
          </p>
        </div>
      )}


      {/* Bottom Grid: 3 Product Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          whileHover={{ y: -5 }}
          className={`rounded-2xl border border-[#FF0000]/60 shadow-[0_0_25px_rgba(255,0,0,0.3)] hover:shadow-[0_0_35px_rgba(255,0,0,0.55)] bg-[#080507]/10 p-6 md:p-7 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group ${xc}`}
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#FF0000]/60 bg-gradient-to-br from-black to-[#1a0508] p-1 shadow-[0_0_15px_rgba(255,0,0,0.35)] shrink-0">
                <img decoding="async" src="/ios-phone-sm.webp" width="64" height="64" alt="iOS Sensi" className="w-full h-full object-cover rounded-xl" referrerPolicy="no-referrer" />
              </div>
              <span className="bg-[#FF0000]/15 text-[#FF1122] border border-[#FF0000]/60 text-[11px] font-black uppercase px-3.5 py-1.5 rounded-full tracking-wider shadow-[0_0_12px_rgba(255,0,0,0.3)]">
                ₹{PLATFORMS.ios.price}{' '}
                <span className="line-through opacity-60 ml-1">
                  ₹{CHRISTMAS.ENABLED ? PLATFORMS.ios.regularPrice : PLATFORMS.ios.originalPrice}
                </span>
              </span>
            </div>
            {CHRISTMAS.ENABLED && <span className="xmas-tag">🎁 ₹{CHRISTMAS.DISCOUNT} OFF</span>}
            <h3 className="text-2xl md:text-3xl font-black text-white uppercase mb-2 tracking-tight">
              iOS <span className="text-[#FF0000] [text-shadow:0_0_15px_rgba(255,0,0,0.8)]">SENSI</span>
            </h3>
            <p className="text-secondary-text text-sm font-medium mb-8 leading-relaxed">
              Custom headshot-focused sensitivity. All iPhone models supported. Smooth touch, better gameplay.
            </p>
          </div>
          <button
            onClick={() => onNavigate('/ios')}
            className="w-full py-3.5 px-4 rounded-full font-bold text-sm text-white bg-red-950/40 hover:bg-red-900/60 border border-red-500/70 hover:border-red-400 flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_15px_rgba(255,26,42,0.25)] hover:shadow-[0_0_25px_rgba(255,26,42,0.5)] cursor-pointer active:scale-98"
          >
            <span>View Details</span>
            <ArrowRight size={16} />
          </button>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className={`rounded-2xl border border-[#18B8FF]/60 shadow-[0_0_25px_rgba(24,184,255,0.25)] hover:shadow-[0_0_35px_rgba(24,184,255,0.5)] bg-[#080507]/10 p-6 md:p-7 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group ${xc}`}
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#18B8FF]/60 bg-gradient-to-br from-black to-[#06182a] p-1 shadow-[0_0_15px_rgba(24,184,255,0.35)] shrink-0">
                <img decoding="async" src="/android-phone-sm.webp" width="64" height="64" alt="Android Sensi" className="w-full h-full object-cover rounded-xl" referrerPolicy="no-referrer" />
              </div>
              <span className="bg-[#18B8FF]/15 text-[#18B8FF] border border-[#18B8FF]/60 text-[11px] font-black uppercase px-3.5 py-1.5 rounded-full tracking-wider shadow-[0_0_12px_rgba(24,184,255,0.3)]">
                ₹{PLATFORMS.android.price}{' '}
                <span className="line-through opacity-60 ml-1">
                  ₹{CHRISTMAS.ENABLED ? PLATFORMS.android.regularPrice : PLATFORMS.android.originalPrice}
                </span>
              </span>
            </div>
            {CHRISTMAS.ENABLED && <span className="xmas-tag">🎁 ₹{CHRISTMAS.DISCOUNT} OFF</span>}
            <h3 className="text-2xl md:text-3xl font-black text-white uppercase mb-2 tracking-tight">
              Android <span className="text-[#18B8FF] [text-shadow:0_0_15px_rgba(24,184,255,0.8)]">SENSI</span>
            </h3>
            <p className="text-secondary-text text-sm font-medium mb-8 leading-relaxed">
              Custom headshot-focused sensitivity. All Android brands supported, including Realme, Vivo &amp; more.
            </p>
          </div>
          <button
            onClick={() => onNavigate('/android')}
            className="w-full py-3.5 px-4 rounded-full font-bold text-sm text-white bg-sky-950/40 hover:bg-sky-900/60 border border-[#18B8FF]/70 hover:border-[#18B8FF] flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_15px_rgba(24,184,255,0.25)] hover:shadow-[0_0_25px_rgba(24,184,255,0.5)] cursor-pointer active:scale-98"
          >
            <span>View Details</span>
            <ArrowRight size={16} />
          </button>
        </motion.div>

        {/* Card 2: FREE SENSI */}
        <motion.div
          whileHover={{ y: -5 }}
          className={`rounded-2xl border border-purple-600/60 shadow-[0_0_25px_rgba(168,85,247,0.25)] hover:shadow-[0_0_35px_rgba(168,85,247,0.45)] bg-[#07050A]/10 p-6 md:p-7 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group ${xc}`}
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="w-14 h-14 rounded-2xl overflow-hidden border border-purple-500/50 bg-black p-0.5 shadow-[0_0_15px_rgba(168,85,247,0.3)] shrink-0">
                <img
                  src="/free-cover-sm.webp"
                  alt="Free Sensi"
                  className="w-full h-full object-cover rounded-xl"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="bg-purple-950/60 text-purple-300 border border-purple-500/50 text-[11px] font-black uppercase px-3.5 py-1.5 rounded-full tracking-wider shadow-[0_0_10px_rgba(168,85,247,0.2)]">
                FREE ACCESS
              </span>
            </div>

            {CHRISTMAS.ENABLED && <span className="xmas-tag">🎅 FREE GIFT</span>}
            <h3 className="text-2xl md:text-3xl font-black text-white uppercase mb-2 tracking-tight">
              FREE{' '}
              <span className="text-[#9333EA] [text-shadow:0_0_12px_rgba(147,51,234,0.7)]">
                SENSI
              </span>
            </h3>

            <p className="text-secondary-text text-sm font-medium mb-8 leading-relaxed">
              Free basic sensitivity setup with instant access for all devices.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/free')}
            className="w-full py-3.5 px-4 rounded-full font-bold text-sm text-white bg-purple-950/40 hover:bg-purple-900/60 border border-purple-500/70 hover:border-purple-400 flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_15px_rgba(168,85,247,0.25)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] cursor-pointer active:scale-98"
          >
            <span>View Details</span>
            <ArrowRight size={16} />
          </button>
        </motion.div>
      </div>

      {/* HUD CODE panel */}
      <motion.div
        whileHover={{ y: -5 }}
        className={`rounded-2xl border border-[#FFB020]/60 shadow-[0_0_25px_rgba(255,176,32,0.25)] hover:shadow-[0_0_35px_rgba(255,176,32,0.5)] bg-[#080507]/10 p-6 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all duration-300 relative overflow-hidden ${xc}`}
      >
        <div className="flex items-center gap-4 md:gap-5">
          <div className="w-16 h-16 rounded-2xl border border-[#FFB020]/60 bg-gradient-to-br from-black to-[#2a1c04] flex items-center justify-center text-[#FFB020] shadow-[0_0_15px_rgba(255,176,32,0.35)] shrink-0">
            <FileText size={28} />
          </div>
          <div>
            {CHRISTMAS.ENABLED && <span className="xmas-tag mr-2">🎁 BONUS</span>}
            <span className="inline-block bg-[#FFB020]/15 text-[#FFB020] border border-[#FFB020]/60 text-[11px] font-black uppercase px-3.5 py-1.5 rounded-full tracking-wider mb-2">
              FREE ACCESS
            </span>
            <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
              HUD <span className="text-[#FFB020] [text-shadow:0_0_15px_rgba(255,176,32,0.8)]">CODE</span>
            </h3>
            <p className="text-secondary-text text-sm font-medium mt-1 leading-relaxed">
              Get the custom HUD code and copy it into your game for a clean, comfortable layout.
            </p>
          </div>
        </div>
        <a
          href={HUD_CODE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="md:w-64 shrink-0 py-3.5 px-4 rounded-full font-bold text-sm text-white bg-[#2a1c04]/60 hover:bg-[#3a2806]/80 border border-[#FFB020]/70 hover:border-[#FFB020] flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_15px_rgba(255,176,32,0.25)] hover:shadow-[0_0_25px_rgba(255,176,32,0.5)] active:scale-95"
        >
          <span>Open HUD Code</span>
          <ArrowRight size={16} />
        </a>
      </motion.div>
    </motion.div>
  );
};
