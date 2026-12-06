import { useEffect } from 'react';
import { MessageSquareText } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import ChatWindow from './ChatWindow';
import { BotMascotIcon } from './MessageBubble';

export default function ChatWidget() {
  const { isWidgetOpen, setIsWidgetOpen, messages, knowledge } = useChat();
  const instituteName = knowledge?.institute?.name;

  useEffect(() => {
    function handleEsc(e) {
      if (e.key === 'Escape' && isWidgetOpen) {
        setIsWidgetOpen(false);
      }
    }
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isWidgetOpen, setIsWidgetOpen]);

  return (
    <>
      {isWidgetOpen && (
        <div
          className="fixed inset-0 sm:inset-auto sm:bottom-5 sm:right-5 z-50 sm:w-[390px] sm:h-[600px] sm:max-h-[calc(100vh-2.5rem)] animate-panel-pop"
          role="dialog"
          aria-modal="true"
          aria-label="AI Counsellor chat widget"
        >
          <ChatWindow variant="widget" onClose={() => setIsWidgetOpen(false)} />
        </div>
      )}

      {!isWidgetOpen && (
        <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3">
          {messages.length === 0 && (
            <button
              type="button"
              onClick={() => setIsWidgetOpen(true)}
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white dark:bg-brand-900 border border-brand-800/15 dark:border-brand-200/20 shadow-editorial text-xs font-medium text-brand-950 dark:text-ivory-50 hover:border-amber-500 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              <span>Fees &amp; Batches poochein</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsWidgetOpen(true)}
            aria-label={`Open ${instituteName || 'AI Counsellor'} chat widget`}
            className="group relative flex items-center gap-2.5 pl-2.5 pr-4 py-2.5 rounded-2xl bg-brand-900 hover:bg-brand-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-ivory-50 dark:text-brand-950 shadow-panel transition-all duration-200 hover:-translate-y-0.5 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <BotMascotIcon className="w-8 h-8 rounded-xl" />
            <div className="text-left">
              <span className="block text-xs font-semibold leading-tight">Ask Counsellor</span>
              <span className="block text-[10px] opacity-80">
                {messages.length > 0 ? `${messages.length} msgs` : 'Instant reply'}
              </span>
            </div>
            <MessageSquareText className="w-4 h-4 ml-0.5 opacity-80 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      )}
    </>
  );
}
