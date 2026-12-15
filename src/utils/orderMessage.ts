// Stylish bold Unicode font (works in WhatsApp & Telegram message text)
export const fancy = (t: string) =>
  Array.from(t).map((ch) => {
    const c = ch.codePointAt(0)!;
    if (c >= 65 && c <= 90) return String.fromCodePoint(0x1d5d4 + c - 65);
    if (c >= 97 && c <= 122) return String.fromCodePoint(0x1d5ee + c - 97);
    if (c >= 48 && c <= 57) return String.fromCodePoint(0x1d7ec + c - 48);
    return ch;
  }).join('');

const LINE = '━━━━━━━━━━━━━━━━━━';

export const buildOrderMessage = (title?: string, price?: string) =>
  [
    `⚡🔥 ${fancy('INSANE OPS')} 🔥⚡`,
    LINE,
    `👋 ${fancy('Hello Insane Ops!')}`,
    `🎯 ${fancy('I want to buy your Sensi')}`,
    '',
    `📦 ${fancy('PRODUCT')}  ➜  ${title ? fancy(title) : ''}`,
    `💎 ${fancy('PRICE')}  ➜  ${price ? fancy(price) : ''}`,
    `📱 ${fancy('MY DEVICE')}  ➜  `,
    '',
    LINE,
    `✅ ${fancy('Ready to order')} 🚀`,
    `💳 ${fancy('Please send payment details')} 🙏`,
  ].join('\n');

export const waLink = (title?: string, price?: string) =>
  `https://wa.me/917873426556?text=${encodeURIComponent(buildOrderMessage(title, price))}`;

export const tgLink = (title?: string, price?: string) =>
  `https://t.me/Insane_opss?text=${encodeURIComponent(buildOrderMessage(title, price))}`;

export const copyOrderMessage = (title?: string, price?: string) => {
  try {
    navigator.clipboard?.writeText(buildOrderMessage(title, price));
  } catch (e) {
    /* ignore */
  }
};

// Footer "Contact Support" message (help request only)
export const buildHelpMessage = () =>
  [
    `⚡🔥 ${fancy('INSANE OPS')} 🔥⚡`,
    LINE,
    `👋 ${fancy('Hello Insane Ops!')}`,
    '',
    `🙋 ${fancy('I need some help from you.')}`,
    `💬 ${fancy('Could you please assist me?')}`,
    '',
    `🙏 ${fancy('Thank you!')}`,
  ].join('\n');

export const waHelpLink = () =>
  `https://wa.me/917873426556?text=${encodeURIComponent(buildHelpMessage())}`;
