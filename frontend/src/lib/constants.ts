export const WHATSAPP_NUMBER = '919875667430';
export const CONTACT_EMAIL = 'helloyaatraexpress@gmail.com';
export const CONTACT_PHONE = '+91 98756 67430';
export const BRAND = 'YaatraExpress';

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
