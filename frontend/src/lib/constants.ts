export const WHATSAPP_NUMBER = '919999999999'; // replace with the real business number
export const CONTACT_EMAIL = 'hello@yaatraexpress.com';
export const CONTACT_PHONE = '+91 99999 99999';
export const BRAND = 'YaatraExpress';

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
