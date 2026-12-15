import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, FileText, RefreshCcw, AlertTriangle, Mail, ArrowLeft } from 'lucide-react';
import { PageRoute } from '../types';
import { waHelpLink } from '../utils/orderMessage';
import type { LegalKind } from '../data/legalRoutes';

interface LegalProps {
  kind: LegalKind;
  onNavigate: (route: PageRoute) => void;
}

const SITE = 'INSANE SENSI';
const UPDATED = 'December 5, 2026';
const TELEGRAM = 'https://t.me/Insane_opss';

interface Section {
  h: string;
  p: string[];
}

interface Doc {
  icon: React.ElementType;
  tag: string;
  title: string;
  intro: string;
  sections: Section[];
}

const DOCS: Record<LegalKind, Doc> = {
  privacy: {
    icon: ShieldCheck,
    tag: 'YOUR DATA',
    title: 'Privacy Policy',
    intro: `This Privacy Policy explains what information ${SITE} ("we", "us", "our") collects when you use our website and how we use and protect it.`,
    sections: [
      {
        h: '1. Information we collect',
        p: [
          'We do not ask you to create an account on this website. We only receive information that you choose to send us when you contact us on WhatsApp, Instagram or Telegram to buy a product or ask for support.',
          'This can include your name or username, your phone model, your payment screenshot or UPI transaction reference, and the messages you send us.',
          'Like most websites, our hosting provider may automatically log basic technical data such as IP address, browser type, device type, pages visited and time of visit.',
        ],
      },
      {
        h: '2. How we use your information',
        p: [
          'To confirm your payment and deliver the sensitivity pack you ordered.',
          'To calibrate settings for your phone model and give support after purchase.',
          'To keep the website secure, fix errors and understand which pages are useful.',
        ],
      },
      {
        h: '3. Payments',
        p: [
          'Payments are made by you directly through UPI apps (Google Pay, PhonePe, Paytm, BHIM or your bank app). We never see or store your UPI PIN, card number, bank password or OTP. Never share these with anyone, including us.',
        ],
      },
      {
        h: '4. Cookies and third-party services',
        p: [
          'This website may use basic cookies or local storage to work properly. We use Google Fonts to load fonts, and our site is hosted on Vercel. When you open a link to WhatsApp, Instagram, Telegram, YouTube or Google Drive, those services have their own privacy policies and we are not responsible for them.',
          'We may use analytics or search tools such as Google Search Console to understand how the website performs in search.',
        ],
      },
      {
        h: '5. Sharing of information',
        p: [
          'We do not sell, rent or trade your personal information. We only share information if required by law or to protect our rights and users.',
        ],
      },
      {
        h: '6. Data retention and security',
        p: [
          'We keep order messages and payment proofs only as long as needed for delivery, support and record keeping. We take reasonable steps to protect information, but no method of transmission over the internet is 100% secure.',
        ],
      },
      {
        h: '7. Your choices',
        p: [
          'You can ask us to delete your chat or order information by messaging us on any of the contact channels. We will act on the request unless we must keep the data by law.',
        ],
      },
      {
        h: '8. Children',
        p: [
          'This website is not meant for children under 13. If you are under 18, please take permission from a parent or guardian before making a purchase.',
        ],
      },
      {
        h: '9. Changes to this policy',
        p: [`We may update this policy from time to time. The latest version will always be on this page with the "Last updated" date.`],
      },
    ],
  },
  terms: {
    icon: FileText,
    tag: 'RULES OF USE',
    title: 'Terms & Conditions',
    intro: `By using this website or buying from ${SITE}, you agree to these Terms & Conditions. Please read them carefully.`,
    sections: [
      {
        h: '1. What we sell',
        p: [
          'We provide digital Free Fire sensitivity settings, DPI values, HUD/touch guides, headshot tutorials and phone optimisation guides. Nothing physical is shipped.',
          'We offer a free pack and paid Premium packs for Android and iOS. Prices are shown on the website in Indian Rupees (₹) and may change at any time.',
        ],
      },
      {
        h: '2. Not a hack, mod or cheat',
        p: [
          'Our products only contain in-game sensitivity values, normal phone settings and aiming tutorials. We do not provide hacks, scripts, mod APKs, injectors or any third-party files.',
        ],
      },
      {
        h: '3. Orders, payment and delivery',
        p: [
          'To buy, you pay through UPI and then send your payment screenshot and phone model to us on WhatsApp, Instagram or Telegram. Delivery is made digitally on the same chat after payment is confirmed.',
          'Delivery time is usually within a few minutes, but may take longer if we are offline or there is a payment delay. Please send correct details so we can finish your order.',
        ],
      },
      {
        h: '4. Results are not guaranteed',
        p: [
          'Sensitivity works differently for every player, phone, screen and playing style. We do not promise any rank, headshot rate or win rate. Practice and skill matter.',
        ],
      },
      {
        h: '5. Personal use and intellectual property',
        p: [
          'All settings, tutorials, designs, logos and content on this website belong to INSANE SENSI. Your purchase gives you a personal, non-transferable licence to use the pack on your own devices.',
          'You may not resell, re-upload, share publicly, leak or claim our content as your own. If we find this, we may stop support and take action.',
        ],
      },
      {
        h: '6. Acceptable use',
        p: [
          'Do not misuse the website, attempt to hack or disrupt it, send fake payment screenshots or abuse our support. We may refuse service to anyone who does.',
        ],
      },
      {
        h: '7. Third-party links',
        p: [
          'The website links to WhatsApp, Instagram, Telegram, YouTube and Google Drive. We do not control these services and are not responsible for their content or availability.',
        ],
      },
      {
        h: '8. Limitation of liability',
        p: [
          `${SITE} is provided "as is". To the maximum extent allowed by law, we are not liable for any indirect loss, account action by a game publisher, or damage arising from the use of our products. Our total liability for any claim is limited to the amount you paid for the product.`,
        ],
      },
      {
        h: '9. Governing law',
        p: ['These terms are governed by the laws of India. Any dispute will be handled in the courts of India.'],
      },
      {
        h: '10. Changes',
        p: ['We may update these terms at any time. Continuing to use the website after changes means you accept the updated terms.'],
      },
    ],
  },
  refund: {
    icon: RefreshCcw,
    tag: 'REFUNDS',
    title: 'Refund & Cancellation Policy',
    intro: `Because ${SITE} sells digital products that are delivered instantly, our refund rules are different from physical goods. Please read before you pay.`,
    sections: [
      {
        h: '1. Digital products',
        p: [
          'Once the sensitivity pack, tutorials or guides have been delivered to you, the product is considered used and payment is generally non-refundable.',
        ],
      },
      {
        h: '2. When we will refund or fix your order',
        p: [
          'You paid but we did not deliver your pack and we cannot deliver it within 24 hours.',
          'You were charged twice for the same order.',
          'The pack delivered is for the wrong platform (for example iOS instead of Android) and we are unable to correct it.',
          'The pack is damaged or does not open, and we cannot send a working copy.',
        ],
      },
      {
        h: '3. When we cannot refund',
        p: [
          'You changed your mind after delivery or bought by mistake.',
          'You did not get the headshot or rank results you expected. Results depend on the player.',
          'You gave a wrong phone model or wrong details. We will, however, try to re-calibrate for the correct device at no extra cost.',
          'Your game account was affected for reasons not linked to our pack.',
        ],
      },
      {
        h: '4. How to request help',
        p: [
          'Message us on WhatsApp, Instagram or Telegram within 48 hours of payment with your payment screenshot and the problem. We will review it and reply as soon as possible.',
          'Approved refunds are sent back to the same UPI account within 5 to 7 working days.',
        ],
      },
      {
        h: '5. Cancellation',
        p: ['You can cancel an order before delivery by messaging us. After delivery, orders cannot be cancelled.'],
      },
    ],
  },
  disclaimer: {
    icon: AlertTriangle,
    tag: 'IMPORTANT',
    title: 'Disclaimer',
    intro: 'Please read this disclaimer to understand what this website is and what it is not.',
    sections: [
      {
        h: '1. Not affiliated with Garena',
        p: [
          'INSANE SENSI is an independent project. We are not affiliated with, endorsed by, sponsored by or connected to Garena, Free Fire or any of their partners. Free Fire and related names, logos and marks belong to their respective owners and are used only to describe the game our settings are made for.',
        ],
      },
      {
        h: '2. No hacks or cheats',
        p: [
          'We do not sell or promote hacks, cheats, mods or any tool that breaks the game rules. We only share sensitivity values and normal phone settings that anyone can set manually.',
        ],
      },
      {
        h: '3. Results may vary',
        p: [
          'Gaming performance depends on your skill, device, network and game version. Any numbers or claims on this website, such as "headshot" or "pure red numbers", describe the style of play our settings aim for and are not a promise of results.',
        ],
      },
      {
        h: '4. Use at your own risk',
        p: [
          'You are responsible for how you use the settings and phone tweaks in our guides. Change phone developer settings carefully. We are not responsible for any loss arising from their use.',
        ],
      },
      {
        h: '5. Pricing and offers',
        p: [
          'Prices, discounts and "limited time" offers on the website may change without notice.',
        ],
      },
    ],
  },
  contact: {
    icon: Mail,
    tag: 'SUPPORT',
    title: 'Contact Us',
    intro: `Need help with an order, payment or setup? Reach ${SITE} on any channel below. We reply as soon as we are online.`,
    sections: [],
  },
};

const contactItems = [
  { label: 'WhatsApp', value: 'Chat for support & orders', href: waHelpLink() },
  { label: 'Telegram', value: '@Insane_opss', href: TELEGRAM },
];

const policyLinks: { label: string; route: PageRoute }[] = [
  { label: 'Privacy Policy', route: '/privacy-policy' },
  { label: 'Terms & Conditions', route: '/terms-and-conditions' },
  { label: 'Refund Policy', route: '/refund-policy' },
  { label: 'Disclaimer', route: '/disclaimer' },
  { label: 'Contact', route: '/contact' },
];

export const Legal: React.FC<LegalProps> = ({ kind, onNavigate }) => {
  const doc = DOCS[kind];
  const Icon = doc.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-3xl mx-auto px-4 py-8 md:py-12"
    >
      <button
        onClick={() => onNavigate('/')}
        className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-secondary-text hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft size={16} />
        <span>Back to Home</span>
      </button>

      <div className="rounded-3xl border border-[#FF0000]/40 bg-[#090406] shadow-[0_0_30px_rgba(255,0,0,0.15)] p-6 md:p-10">
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-2xl bg-[#FF0000]/15 text-[#FF0000] border border-[#FF0000]/40 flex items-center justify-center shrink-0 shadow-[0_0_18px_rgba(255,0,0,0.3)]">
            <Icon size={26} />
          </div>
          <div>
            <span className="text-[11px] font-black tracking-widest text-accent uppercase block">{doc.tag}</span>
            <h1 className="text-2xl md:text-4xl font-black text-white tracking-tight uppercase">{doc.title}</h1>
          </div>
        </div>

        {kind !== 'contact' && (
          <p className="text-xs text-secondary-text font-medium mb-4">Last updated: {UPDATED}</p>
        )}
        <p className="text-secondary-text text-sm md:text-base leading-relaxed mb-8">{doc.intro}</p>

        {kind === 'contact' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {contactItems.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-black/50 border border-white/10 hover:border-[#FF0000]/60 hover:shadow-[0_0_20px_rgba(255,0,0,0.25)] transition-all"
              >
                <div className="text-sm font-black text-white uppercase tracking-wide">{c.label}</div>
                <div className="text-xs text-secondary-text mt-1">{c.value}</div>
              </a>
            ))}
          </div>
        ) : (
          <div className="space-y-7">
            {doc.sections.map((s) => (
              <section key={s.h}>
                <h2 className="text-base md:text-lg font-black text-white mb-2">{s.h}</h2>
                {s.h.startsWith('2. When we will') || s.h.startsWith('3. When we cannot') || s.h.startsWith('2. How we use') ? (
                  <ul className="list-disc pl-5 space-y-1.5 text-secondary-text text-sm leading-relaxed">
                    {s.p.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                ) : (
                  <div className="space-y-2.5">
                    {s.p.map((line) => (
                      <p key={line} className="text-secondary-text text-sm leading-relaxed">
                        {line}
                      </p>
                    ))}
                  </div>
                )}
              </section>
            ))}
            <p className="text-secondary-text text-sm leading-relaxed pt-2 border-t border-white/10">
              Questions about this page? Visit our{' '}
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="text-accent font-bold hover:underline"
              >
                Contact page
              </a>
              .
            </p>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2">
        {policyLinks.map((l) => (
          <a
            key={l.route}
            href={l.route}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(l.route);
            }}
            className="text-xs font-bold text-secondary-text hover:text-white transition-colors"
          >
            {l.label}
          </a>
        ))}
      </div>
    </motion.div>
  );
};
