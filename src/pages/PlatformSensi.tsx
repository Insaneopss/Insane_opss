import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Zap, Check, Target, Smartphone, Gauge, Sparkles } from 'lucide-react';
import { PageRoute } from '../types';
import { BuyModal } from '../components/BuyModal';
import { PLATFORMS, PlatformId } from '../data/platforms';
import { CHRISTMAS } from '../data/christmas';

interface PlatformSensiProps {
  platform: PlatformId;
  onNavigate?: (route: PageRoute) => void;
}

const ICONS = [Target, Smartphone, Gauge];
const xc = CHRISTMAS.ENABLED ? 'xmas-card' : '';

export const PlatformSensi: React.FC<PlatformSensiProps> = ({ platform }) => {
  const [open, setOpen] = useState(false);
  const p = PLATFORMS[platform];
  const c = p.color;
  const rgb = p.rgb;
  const base = CHRISTMAS.ENABLED ? p.regularPrice : p.originalPrice;
  const off = Math.round((1 - p.price / base) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto px-4 py-8 md:py-12 flex flex-col gap-8"
    >
      {CHRISTMAS.ENABLED && (
        <div className="xmas-hero xmas-hero-big" style={{ padding: '1.2rem 1.2rem 1.8rem' }}>
          <span className="xmas-chip">🎄 {CHRISTMAS.BANNER_TEXT} 🎄</span>
          <p className="mt-2 text-sm md:text-base font-bold text-white">
            🎁 Flat ₹{CHRISTMAS.DISCOUNT} OFF — was ₹{p.regularPrice}, now ₹{p.price}
          </p>
        </div>
      )}

      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight">
          INSANE <span style={{ color: c, textShadow: `0 0 18px rgba(${rgb},0.7)` }}>{p.name}</span>
        </h1>
        <p className="text-secondary-text mt-3 max-w-2xl mx-auto leading-relaxed">{p.tagline}</p>
      </div>

      <div className={`rounded-2xl md:rounded-3xl border-2 bg-black/70 overflow-hidden transition-all ${xc}`}
        style={{ borderColor: `rgba(${rgb},0.55)`, boxShadow: `0 0 35px rgba(${rgb},0.25)` }}>
        <div className="p-4 md:p-6 flex justify-center">
          <div className="w-full max-w-sm aspect-square rounded-2xl flex items-center justify-center overflow-hidden" style={{ border: `1px solid rgba(${rgb},0.5)`, boxShadow: `0 0 35px rgba(${rgb},0.3)` }}>
            <img decoding="async" width="900" height="900" src={p.image} alt={p.name} className="h-full w-full object-cover" />
          </div>
        </div>

        <div className="p-5 md:p-8 flex flex-col gap-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="text-xs uppercase tracking-widest text-secondary-text font-bold block mb-1">
                {CHRISTMAS.ENABLED ? '🎄 Christmas Offer' : 'Limited Time Offer'}
              </span>
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-4xl md:text-5xl font-black text-white leading-none">₹{p.price}</span>
                <span className="text-xl text-secondary-text line-through font-medium">₹{CHRISTMAS.ENABLED ? p.regularPrice : p.originalPrice}</span>
              </div>
            </div>
            <span className="px-4 py-2 rounded-full font-black text-sm whitespace-nowrap" style={{ color: c, background: `rgba(${rgb},0.12)`, border: `1px solid rgba(${rgb},0.55)`, boxShadow: `0 0 15px rgba(${rgb},0.3)` }}>
              {off}% OFF
            </span>
          </div>

          <div className="space-y-2.5">
            {p.points.map((pt, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <div key={i} className="flex items-start gap-3 text-sm md:text-base text-[#f3f4f6] font-medium">
                  <span className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `rgba(${rgb},0.15)`, color: c }}>
                    <Icon size={16} />
                  </span>
                  <span className="pt-1">{pt}</span>
                </div>
              );
            })}
          </div>

          <motion.button
            onClick={() => setOpen(true)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center justify-center gap-3 py-4 rounded-full text-lg font-black tracking-wider uppercase cursor-pointer"
            style={{ background: c, color: platform === 'android' ? '#00131c' : '#fff', boxShadow: `0 0 22px rgba(${rgb},0.55)` }}
          >
            <Zap size={22}  />
            <span>BUY NOW — ₹{p.price}</span>
          </motion.button>
        </div>
      </div>

      <div
        className={`p-6 rounded-3xl bg-[#090406] ${xc}`}
        style={{ border: `1px solid rgba(${rgb},0.3)` }}
      >
        <div className="flex items-center gap-2 text-xs font-black tracking-widest uppercase mb-2" style={{ color: c }}>
          <Check size={14} /> Compatibility
        </div>
        <h2 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">{p.supportTitle}</h2>
        <p className="text-sm text-secondary-text mt-2 leading-relaxed">{p.supportText}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {p.chips.map((chip) => (
            <span
              key={chip}
              className="px-3 py-1.5 rounded-full text-xs font-bold text-white"
              style={{ background: `rgba(${rgb},0.12)`, border: `1px solid rgba(${rgb},0.45)` }}
            >
              {chip}
            </span>
          ))}
        </div>
      </div>

      <div className={`p-6 rounded-3xl bg-[#090406] ${xc}`}
        style={{ border: `1px solid rgba(${rgb},0.3)` }}>
        <div className="flex items-center gap-2 text-xs font-black tracking-widest uppercase mb-4" style={{ color: c }}>
          <Sparkles size={14} /> What you get
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {p.features.map((f, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-[#e5e7eb] font-medium">
              <Check size={16} className="shrink-0" style={{ color: c }} />
              <span>{f}</span>
            </div>
          ))}
        </div>
      </div>

      <BuyModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title={`INSANE ${p.name.toUpperCase()}`}
        price={`₹${p.price}`}
        originalPrice={`₹${base}`}
        theme="premium"
      />
    </motion.div>
  );
};
