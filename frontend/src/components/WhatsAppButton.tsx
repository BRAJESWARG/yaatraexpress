import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '@/lib/constants';

export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink('Hi YaatraExpress! I have a question about an adventure.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-glow transition hover:scale-105"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
