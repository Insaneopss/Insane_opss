// ===== CHRISTMAS MODE =====
// Sab kuch ek hi switch se control hota hai.
// Christmas khatam hone ke baad sirf neeche ENABLED ko false kar do -> site wapas purani prices + theme pe.
export const CHRISTMAS = {
  ENABLED: false,
  DISCOUNT: 100, // flat Rs off on iOS & Android
  BANNER_TEXT: 'MERRY CHRISTMAS SALE',
};

export const xmasPrice = (base: number) =>
  CHRISTMAS.ENABLED ? base - CHRISTMAS.DISCOUNT : base;
