function formatTime(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

export function BotMascotIcon({ className = 'w-8 h-8' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="12" className="fill-brand-800 dark:fill-brand-700" />
      <path
        d="M11 26.5C11 24.5 13 23 16 23H20V30H14.5C12.5 30 11 28.6 11 26.5Z"
        className="fill-ivory-100/95"
      />
      <path
        d="M29 26.5C29 24.5 27 23 24 23H20V30H25.5C27.5 30 29 28.6 29 26.5Z"
        className="fill-ivory-200/95"
      />
      <path
        d="M20 9C22.4 12.1 24.2 14.3 24.2 16.8C24.2 19.1 22.3 20.8 20 20.8C17.7 20.8 15.8 19.1 15.8 16.8C15.8 14.3 17.6 12.1 20 9Z"
        className="fill-amber-400"
      />
      <circle cx="20" cy="17" r="1.8" className="fill-brand-900" />
    </svg>
  );
}

function renderFormattedText(text) {
  const lines = text.split('\n');
  return lines.map((line, idx) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <span key={idx} className="block min-h-[1.15em]">
        {parts.map((part, pIdx) => {
          if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
            return (
              <strong key={pIdx} className="font-semibold">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <span key={pIdx}>{part}</span>;
        })}
      </span>
    );
  });
}

export default function MessageBubble({ message }) {
  const isUser = message.role === 'user';

  return (
    <div
      className={`animate-message-in flex items-end gap-2.5 ${
        isUser ? 'justify-end' : 'justify-start'
      }`}
    >
      {!isUser && (
        <div className="shrink-0 mb-4">
          <BotMascotIcon className="w-8 h-8 shadow-sm rounded-xl" />
        </div>
      )}

      <div className={`flex flex-col max-w-[82%] sm:max-w-[78%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={
            isUser
              ? 'px-4 py-2.5 text-[14px] leading-relaxed bg-brand-800 text-ivory-50 dark:bg-brand-600 rounded-2xl rounded-br-sm shadow-sm'
              : 'px-4 py-3 text-[14px] leading-relaxed bg-white dark:bg-brand-900/90 text-brand-950 dark:text-ivory-50 border border-brand-800/10 dark:border-brand-200/15 rounded-2xl rounded-bl-sm shadow-sm'
          }
        >
          {renderFormattedText(message.content)}
        </div>
        <span className="mt-1 px-1 text-[11px] text-brand-800/55 dark:text-brand-200/55">
          {formatTime(message.timestamp)}
        </span>
      </div>
    </div>
  );
}
