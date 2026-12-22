// Business contact details used across the site.
export const COMPANY = 'Elemark Impex LLP';
export const TAGLINE = 'Connecting Industries. Delivering Trust.';

export const EMAIL = 'elemarkimpexllp@gmail.com';
export const WHATSAPP_NUMBER = '917719078653'; // country code + number, digits only
export const PHONE_DISPLAY = '+91 77190 78653';
export const whatsappUrl = (text?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const ADDRESS_LINES = ['G1, Swapna Kamal, Resham Oli,', 'Itwari, Nagpur 440002,', 'Maharashtra, India'];
export const ADDRESS_ONE_LINE = 'G1, Swapna Kamal, Resham Oli, Itwari, Nagpur 440002, Maharashtra, India';
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent('Itwari, Nagpur 440002, Maharashtra, India')}&output=embed`;
export const BUSINESS_HOURS = 'Mon – Sat, 10:00 AM – 7:00 PM IST';
