export type LegalKind = 'privacy' | 'terms' | 'refund' | 'disclaimer' | 'contact';

export const LEGAL_ROUTES: Record<string, LegalKind> = {
  '/privacy-policy': 'privacy',
  '/terms-and-conditions': 'terms',
  '/refund-policy': 'refund',
  '/disclaimer': 'disclaimer',
  '/contact': 'contact',
};
