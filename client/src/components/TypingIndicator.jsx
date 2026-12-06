import { BotMascotIcon } from './MessageBubble';

export default function TypingIndicator() {
  return (
    <div
      className="animate-message-in flex items-end gap-2.5 justify-start"
      role="status"
      aria-label="Counsellor is typing"
    >
      <div className="shrink-0">
        <BotMascotIcon className="w-8 h-8 shadow-sm rounded-xl" />
      </div>
      <div className="px-4 py-3.5 bg-white dark:bg-brand-900/90 border border-brand-800/10 dark:border-brand-200/15 rounded-2xl rounded-bl-sm shadow-sm flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-brand-600 dark:bg-amber-400 typing-dot-1" />
        <span className="w-2 h-2 rounded-full bg-brand-600 dark:bg-amber-400 typing-dot-2" />
        <span className="w-2 h-2 rounded-full bg-brand-600 dark:bg-amber-400 typing-dot-3" />
      </div>
    </div>
  );
}
