/**
 * Storefront configuration.
 * Edit this file to customize the brand name, contact details, currency,
 * and WhatsApp ordering number in one place.
 */

export const STORE_CONFIG = {
  /** Brand display name used across header, footer, page titles, and WhatsApp orders */
  brandName: 'Liora Beauty',

  /** Short tagline used in the footer and metadata */
  tagline: 'Simple, gentle essentials for calm daily routines.',

  /**
   * Seller WhatsApp number with country code, digits only (no +, spaces, or dashes).
   * Example for India: 919876543210
   * Replace with your real WhatsApp Business number before publishing.
   */
  whatsappNumber: '919876543210',

  /** Human-readable WhatsApp number shown on the Contact page */
  whatsappDisplay: '+91 98765 43210',

  /** Contact email address */
  email: 'hello@liorabeauty.example',

  /** Currency configuration used for displaying product prices and subtotals */
  currency: {
    code: 'INR',
    symbol: '₹',
    locale: 'en-IN',
  },

  /** Business hours shown on the Contact page */
  businessHours: [
    { days: 'Monday – Friday', hours: '10:00 AM – 6:30 PM IST' },
    { days: 'Saturday', hours: '10:00 AM – 4:00 PM IST' },
    { days: 'Sunday', hours: 'Closed' },
  ],

  /** Approximate shipping/location note shown cleanly in footer and Contact FAQ */
  locationNote: 'Mumbai, India',
  dispatchNote: 'Orders are confirmed personally on WhatsApp and dispatched within 2 working days.',
  freeShippingThreshold: 1499,
} as const;

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat(STORE_CONFIG.currency.locale, {
    style: 'currency',
    currency: STORE_CONFIG.currency.code,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppOrderUrl(message: string): string {
  const digits = STORE_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppChatUrl(prefill?: string): string {
  const digits = STORE_CONFIG.whatsappNumber.replace(/\D/g, '');
  if (!prefill) {
    return `https://wa.me/${digits}`;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(prefill)}`;
}
