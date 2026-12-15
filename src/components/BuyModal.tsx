
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { waLink, tgLink, copyOrderMessage } from '../utils/orderMessage';
import { X, Sparkles, Send, ShieldCheck, MessageCircle } from 'lucide-react';

interface BuyModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  price?: string;
  originalPrice?: string;
  theme?: string;
}


export const BuyModal: React.FC<BuyModalProps> = ({
  isOpen,
  onClose,
  title = 'PREMIUM SENSI PACK',
  price = '₹399',
  originalPrice = '₹999',
}) => {
  const themeClasses = {
    border: 'border-accent/40',
    shadow: 'shadow-[0_0_50px_rgba(255,0,0,0.3)]',
    topGlow: 'via-accent',
    ambientGlow: 'bg-accent/10',
    badge: 'bg-accent/10 border-accent/30 text-accent',
    price: 'text-accent',
  };

  const handleClose = () => {
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/85"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className={`relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-[#0A0A0F] border ${themeClasses.border} rounded-2xl p-5 sm:p-7 ${themeClasses.shadow} overflow-hidden z-10`}
          >
            <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent ${themeClasses.topGlow} to-transparent`} />

            <div className={`absolute top-0 right-0 w-32 h-32 ${themeClasses.ambientGlow} rounded-full pointer-events-none`} style={{ background: 'radial-gradient(circle, rgba(255,0,0,0.18), transparent 70%)' }} />

            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-secondary-text hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <div className="text-center mb-5">
              <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider mb-3 ${themeClasses.badge}`}>
                <Sparkles size={12} /> Direct Instant Order
              </div>

              <h3 className="text-2xl font-black text-white tracking-tight uppercase mb-1">
                {title}
              </h3>

              <div className="flex items-center justify-center gap-2 mt-2">
                <span className={`text-3xl font-black ${themeClasses.price}`}>
                  {price}
                </span>

                {originalPrice && (
                  <span className="text-lg text-secondary-text line-through opacity-60">
                    {originalPrice}
                  </span>
                )}
              </div>
            </div>

            <div className="text-center mb-5">
              <div className="inline-flex items-center gap-2 text-white font-bold text-base mb-2">
                <Send size={19} className="text-accent" />
                Order on Telegram or WhatsApp
              </div>

              <p className="text-secondary-text text-sm leading-relaxed">
                Contact INSANE OPS on Telegram or WhatsApp to place your order.
              </p>
            </div>

            <a
              href={tgLink(title, price)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => { copyOrderMessage(title, price); handleClose(); }}
              className="w-full py-3.5 px-5 rounded-xl font-black text-white bg-accent hover:opacity-95 shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Send size={18} />
              Continue to Telegram
            </a>

            <a
              href={waLink(title, price)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => { copyOrderMessage(title, price); handleClose(); }}
              className="w-full mt-3 py-3.5 px-5 rounded-xl font-black text-white shadow-lg transition-all flex items-center justify-center gap-2"
              style={{ background: '#25D366' }}
            >
              <MessageCircle size={18} />
              Continue to WhatsApp
            </a>

            <div className="flex items-center justify-center gap-2 text-xs text-secondary-text bg-white/2 border border-white/5 py-2.5 px-4 rounded-xl mt-5">
              <ShieldCheck size={16} className="text-green-400 shrink-0" />
              <span>Contact us for order details</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
