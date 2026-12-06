import { MessageCircle } from 'lucide-react';
import { useChat } from '../context/ChatContext';

export default function WhatsAppButton({ compact = false }) {
  const { knowledge } = useChat();
  const whatsappNumber = knowledge?.contact?.whatsappNumber;
  const prefill = knowledge?.contact?.whatsappPrefill || '';

  if (!whatsappNumber) {
    return (
      <span
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/10 text-white/60 text-xs"
        aria-hidden="true"
      >
        <span className="w-3.5 h-3.5 rounded-full bg-white/20 animate-pulse" />
        {!compact && <span className="w-14 h-3 rounded bg-white/20 animate-pulse" />}
      </span>
    );
  }

  const href = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(prefill)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with institute counsellor"
      title="Chat on WhatsApp"
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-brand-950 shadow-sm transition-all duration-150 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400"
    >
      <MessageCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={2.3} />
      <span>{compact ? 'WhatsApp' : 'WhatsApp Desk'}</span>
    </a>
  );
}
