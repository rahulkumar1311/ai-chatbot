import { Sparkles } from 'lucide-react';

export default function SuggestionChips({ chips = [], onSelect, disabled = false }) {
  if (!chips.length) return null;

  return (
    <div
      className="flex flex-wrap gap-1.5 px-3 sm:px-4 py-2 border-t border-brand-800/10 dark:border-brand-200/10 bg-ivory-50/80 dark:bg-brand-950/60"
      aria-label="Quick question suggestions"
    >
      {chips.map((chip) => (
        <button
          key={chip}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(chip)}
          className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white dark:bg-brand-900 text-brand-800 dark:text-brand-100 border border-brand-800/15 dark:border-brand-200/20 hover:border-amber-500 hover:bg-amber-50 dark:hover:bg-amber-500/15 hover:text-brand-950 dark:hover:text-amber-200 transition-all duration-150 active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
        >
          <Sparkles className="w-3 h-3 text-amber-600 dark:text-amber-400 transition-transform group-hover:rotate-12" />
          <span>{chip}</span>
        </button>
      ))}
    </div>
  );
}
