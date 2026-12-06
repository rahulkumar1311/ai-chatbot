import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, Maximize2, Moon, RotateCcw, SendHorizontal, Sun, Trash2, X } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import MessageBubble, { BotMascotIcon } from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import SuggestionChips from './SuggestionChips';
import LeadForm from './LeadForm';
import WhatsAppButton from './WhatsAppButton';

function EmptyChatIllustration() {
  return (
    <div className="flex flex-col items-center justify-center text-center px-5 py-8 my-auto">
      <svg
        viewBox="0 0 180 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-40 h-28 mb-4"
        aria-hidden="true"
      >
        <ellipse cx="90" cy="108" rx="64" ry="10" className="fill-brand-800/10 dark:fill-brand-200/10" />
        <rect x="44" y="42" width="92" height="58" rx="12" className="fill-white dark:fill-brand-900 stroke-brand-800/20 dark:stroke-brand-200/20" strokeWidth="2" />
        <path d="M90 42V100" className="stroke-brand-800/15 dark:stroke-brand-200/15" strokeWidth="2" />
        <path d="M56 58H80M56 68H76M56 78H78" className="stroke-brand-600/45 dark:stroke-brand-200/45" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M100 58H124M100 68H120M100 78H116" className="stroke-amber-500/70" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="136" cy="34" r="16" className="fill-amber-400/20 dark:fill-amber-400/15" />
        <path
          d="M136 22C139 25.8 141.4 28.6 141.4 31.8C141.4 34.8 139 37 136 37C133 37 130.6 34.8 130.6 31.8C130.6 28.6 133 25.8 136 22Z"
          className="fill-amber-500"
        />
      </svg>
      <h3 className="font-display text-lg font-semibold text-brand-950 dark:text-ivory-50">
        Namaste! How can I help today?
      </h3>
      <p className="mt-1.5 text-xs sm:text-sm text-brand-800/75 dark:text-brand-200/75 max-w-xs leading-relaxed">
        Ask about course fees, batch timings, faculty, or admissions in English, Hinglish, or हिंदी.
      </p>
    </div>
  );
}

export default function ChatWindow({ variant = 'widget', onClose }) {
  const navigate = useNavigate();
  const {
    messages, isTyping, chatError, darkMode, toggleDarkMode,
    knowledge, knowledgeLoading, shouldShowLeadForm,
    sendMessage, retryLastMessage, clearChat, setIsWidgetOpen,
  } = useChat();

  const [input, setInput] = useState('');
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  const instituteName = knowledge?.institute?.name;
  const quickReplies = knowledge?.quickReplies || [];
  const isWidget = variant === 'widget';

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, chatError, shouldShowLeadForm]);

  function handleSend() {
    if (!input.trim() || isTyping) return;
    const text = input;
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    sendMessage(text);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  function handleInputChange(e) {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 96)}px`;
  }

  function handleExpand() {
    setIsWidgetOpen(false);
    navigate('/chat');
  }

  return (
    <section
      aria-label="Institute AI Counsellor Chat"
      className={`flex flex-col h-full bg-ivory-50 dark:bg-brand-950 text-brand-950 dark:text-ivory-50 overflow-hidden ${
        isWidget
          ? 'sm:rounded-3xl border border-brand-800/15 dark:border-brand-200/15 shadow-panel'
          : 'rounded-2xl sm:rounded-3xl border border-brand-800/12 dark:border-brand-200/15 shadow-editorial'
      }`}
    >
      {/* Header */}
      <header className="shrink-0 px-4 py-3 bg-brand-900 dark:bg-brand-900/95 text-ivory-50 flex items-center justify-between gap-2 border-b border-white/10">
        <div className="flex items-center gap-2.5 min-w-0">
          <BotMascotIcon className="w-9 h-9 shrink-0 rounded-xl ring-1 ring-amber-400/40" />
          <div className="min-w-0">
            {knowledgeLoading && !instituteName ? (
              <div className="h-4 w-28 rounded bg-white/20 animate-pulse mb-1" />
            ) : (
              <h2 className="font-display text-sm sm:text-base font-semibold truncate">
                {instituteName || 'Admission Desk'}
              </h2>
            )}
            <p className="flex items-center gap-1.5 text-[11px] text-brand-100/85">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>AI Counsellor • Hindi / Hinglish / EN</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <WhatsAppButton compact={isWidget} />

          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Light mode' : 'Dark mode'}
            className="p-1.5 rounded-lg text-brand-100/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={clearChat}
              aria-label="Clear chat history"
              title="Clear chat"
              className="p-1.5 rounded-lg text-brand-100/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}

          {isWidget && (
            <button
              type="button"
              onClick={handleExpand}
              aria-label="Open full-page chat view"
              title="Expand to full-page chat"
              className="p-1.5 rounded-lg text-brand-100/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          )}

          {isWidget && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close chat panel"
              title="Close"
              className="p-1.5 rounded-lg text-brand-100/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </header>

      {/* Message Stream */}
      <div
        className="flex-1 overflow-y-auto chat-scroll px-3.5 sm:px-5 py-4 space-y-3.5 flex flex-col"
        role="log"
        aria-live="polite"
      >
        {messages.length === 0 ? (
          <EmptyChatIllustration />
        ) : (
          messages.map((msg) => <MessageBubble key={msg.id} message={msg} />)
        )}

        {isTyping && <TypingIndicator />}

        {chatError && (
          <div
            role="alert"
            className="animate-message-in p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/50 border border-red-300/70 dark:border-red-500/30 text-red-900 dark:text-red-100 flex items-start justify-between gap-3"
          >
            <div className="flex items-start gap-2.5 text-xs leading-relaxed">
              <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
              <p>{chatError.message}</p>
            </div>
            <button
              type="button"
              onClick={retryLastMessage}
              className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-red-600 hover:bg-red-700 text-white transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          </div>
        )}

        {shouldShowLeadForm && <LeadForm source={variant} />}

        <div ref={bottomRef} />
      </div>

      {/* Suggestion Chips */}
      <SuggestionChips chips={quickReplies} onSelect={sendMessage} disabled={isTyping} />

      {/* Composer */}
      <div className="shrink-0 p-3 sm:px-4 bg-white dark:bg-brand-900/70 border-t border-brand-800/10 dark:border-brand-200/10">
        <div className="flex items-end gap-2 bg-ivory-50 dark:bg-brand-950 border border-brand-800/15 dark:border-brand-200/20 rounded-2xl px-3 py-2 focus-within:ring-2 focus-within:ring-brand-600 dark:focus-within:ring-amber-400 transition-shadow">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="Apna sawal poochein... (Enter to send)"
            aria-label="Type your message"
            className="flex-1 resize-none bg-transparent text-sm text-brand-950 dark:text-ivory-50 placeholder:text-brand-800/45 dark:placeholder:text-brand-200/45 focus:outline-none max-h-24 leading-relaxed"
          />
          <button
            type="button"
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            aria-label="Send message"
            className="shrink-0 p-2 rounded-xl bg-brand-800 hover:bg-brand-700 dark:bg-amber-500 dark:hover:bg-amber-400 text-ivory-50 dark:text-brand-950 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
          >
            <SendHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
