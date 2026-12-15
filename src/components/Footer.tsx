
import React from 'react';
import { MessageCircle, Youtube } from 'lucide-react';
import { waHelpLink } from '../utils/orderMessage';

interface FooterProps {
  onNavigate?: (route: any) => void;
}

const YOUTUBE_URL = 'https://youtube.com/@insane_ops';

const LEGAL_LINKS = [
  { label: 'Privacy Policy', route: '/privacy-policy' },
  { label: 'Terms & Conditions', route: '/terms-and-conditions' },
  { label: 'Refund Policy', route: '/refund-policy' },
  { label: 'Disclaimer', route: '/disclaimer' },
  { label: 'Contact', route: '/contact' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="w-full py-8 px-4 border-t border-white/5 mt-16 bg-black/40">
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center gap-5 text-center">
        <div className="flex items-center gap-3">
          <a
            href={waHelpLink()}
            target="_blank"
            rel="noopener noreferrer"
            title="WhatsApp Contact Support"
            aria-label="WhatsApp Contact Support"
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-secondary-text hover:text-accent hover:border-accent/50 transition-all duration-300 hover:scale-110"
          >
            <MessageCircle size={18} />
          </a>
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="INSANE OPS on YouTube"
            aria-label="INSANE OPS on YouTube"
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-secondary-text hover:text-[#FF0000] hover:border-[#FF0000]/60 hover:shadow-[0_0_15px_rgba(255,0,0,0.4)] transition-all duration-300 hover:scale-110"
          >
            <Youtube size={18} />
          </a>
        </div>
        <a
          href={YOUTUBE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest text-white bg-red-950/50 hover:bg-red-900/60 border border-red-500/70 hover:border-red-400 shadow-[0_0_15px_rgba(255,26,42,0.3)] hover:shadow-[0_0_25px_rgba(255,26,42,0.55)] transition-all duration-300 active:scale-95"
        >
          <Youtube size={14} className="text-[#FF0000]" />
          <span>Subscribe on YouTube</span>
        </a>
        <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          {LEGAL_LINKS.map((l) => (
            <a
              key={l.route}
              href={l.route}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate(l.route);
                }
              }}
              className="text-xs font-bold text-secondary-text hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div>
          <p className="text-secondary-text text-xs font-medium text-center">
            © {new Date().getFullYear()} INSANE. All Rights Reserved. Not affiliated with game developers.
          </p>
        </div>
      </div>
    </footer>
  );
};
