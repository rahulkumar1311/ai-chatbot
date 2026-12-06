import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  Info,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  X,
} from 'lucide-react';
import { useChat } from '../context/ChatContext';
import ChatWindow from './ChatWindow';
import { BotMascotIcon } from './MessageBubble';

function SidebarSkeleton() {
  return (
    <div className="space-y-4 animate-pulse p-5">
      <div className="h-5 w-36 rounded bg-brand-800/15 dark:bg-brand-200/15" />
      <div className="h-24 rounded-2xl bg-brand-800/10 dark:bg-brand-200/10" />
      <div className="h-24 rounded-2xl bg-brand-800/10 dark:bg-brand-200/10" />
      <div className="h-28 rounded-2xl bg-brand-800/10 dark:bg-brand-200/10" />
    </div>
  );
}

function SidebarContent({ knowledge, knowledgeLoading, knowledgeError, reloadKnowledge }) {
  if (knowledgeLoading && !knowledge) return <SidebarSkeleton />;

  if (knowledgeError && !knowledge) {
    return (
      <div className="p-5 text-center space-y-3">
        <p className="text-xs text-brand-800/80 dark:text-brand-200/80">{knowledgeError}</p>
        <button
          type="button"
          onClick={reloadKnowledge}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-brand-800 text-ivory-50"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Retry</span>
        </button>
      </div>
    );
  }

  const institute = knowledge?.institute;
  const courses = knowledge?.courses || [];
  const batches = knowledge?.batches?.slots || [];
  const contact = knowledge?.contact;

  return (
    <div className="p-5 space-y-5 overflow-y-auto chat-scroll h-full">
      <div className="flex items-center gap-3">
        <BotMascotIcon className="w-10 h-10 rounded-xl shrink-0" />
        <div>
          <h1 className="font-display text-lg font-semibold text-brand-950 dark:text-ivory-50">
            {institute?.name}
          </h1>
          <p className="text-xs text-brand-800/70 dark:text-brand-200/70">{institute?.city}</p>
        </div>
      </div>

      {/* Courses */}
      <div>
        <h2 className="text-[11px] font-bold uppercase tracking-wider text-brand-700 dark:text-amber-400 mb-2">
          Courses &amp; Fees
        </h2>
        <div className="space-y-2">
          {courses.map((c) => (
            <div
              key={c.id}
              className="p-3 rounded-2xl bg-ivory-50 dark:bg-brand-950/70 border border-brand-800/10 dark:border-brand-200/15"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-brand-950 dark:text-ivory-50">
                  {c.name}
                </span>
                <span className="text-xs font-bold text-amber-700 dark:text-amber-300">
                  {c.feeMonthly}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-brand-800/70 dark:text-brand-200/70">
                {c.subjects?.join(', ')}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Batch Timings */}
      {batches.length > 0 && (
        <div>
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-brand-700 dark:text-amber-400 mb-2">
            Batch Timings
          </h2>
          <div className="space-y-1.5">
            {batches.map((b) => (
              <div
                key={b.name}
                className="flex items-center justify-between text-xs px-3 py-2 rounded-xl bg-ivory-50 dark:bg-brand-950/70 border border-brand-800/10 dark:border-brand-200/15"
              >
                <span className="font-medium flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  {b.name}
                </span>
                <span className="text-brand-800/80 dark:text-brand-200/80">{b.timing}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Contact + CSS/SVG Map Placeholder */}
      {contact && (
        <div className="space-y-2.5">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-brand-700 dark:text-amber-400">
            Campus &amp; Contact
          </h2>
          <div className="p-3.5 rounded-2xl bg-ivory-50 dark:bg-brand-950/70 border border-brand-800/10 dark:border-brand-200/15 space-y-2 text-xs">
            <p className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <span>{contact.address}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>{contact.phone}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span className="truncate">{contact.email}</span>
            </p>
            <p className="text-[11px] text-brand-800/65 dark:text-brand-200/65 pt-1 border-t border-brand-800/10 dark:border-brand-200/10">
              Office: {contact.officeHours}
            </p>
          </div>

          {/* Pure SVG Campus Location Card (no external images) */}
          <div className="relative overflow-hidden rounded-2xl border border-brand-800/12 dark:border-brand-200/15 bg-brand-50 dark:bg-brand-950 p-3">
            <svg viewBox="0 0 260 92" className="w-full h-20" aria-hidden="true">
              <path d="M0 30H260M0 64H260M70 0V92M185 0V92" className="stroke-brand-800/15 dark:stroke-brand-200/15" strokeWidth="6" />
              <path d="M20 75L140 20L245 55" className="stroke-amber-500/40" strokeWidth="3" strokeDasharray="5 4" fill="none" />
              <circle cx="140" cy="44" r="14" className="fill-amber-500/25" />
              <circle cx="140" cy="44" r="6" className="fill-brand-800 dark:fill-amber-400" />
            </svg>
            <p className="text-[11px] font-medium text-brand-900 dark:text-ivory-100 mt-1">
              {contact.landmark || contact.address}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ChatPage() {
  const { knowledge, knowledgeLoading, knowledgeError, reloadKnowledge } = useChat();
  const [mobileInfoOpen, setMobileInfoOpen] = useState(false);

  return (
    <div className="h-screen paper-grid-bg flex flex-col overflow-hidden">
      {/* Top Bar */}
      <div className="shrink-0 px-4 sm:px-6 h-14 flex items-center justify-between border-b border-brand-800/10 dark:border-brand-200/10 bg-ivory-50/90 dark:bg-brand-950/90 backdrop-blur-md">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-brand-900 dark:text-ivory-50 hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileInfoOpen(true)}
          className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-brand-900 border border-brand-800/15 dark:border-brand-200/20"
        >
          <Info className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          <span>Courses &amp; Info</span>
        </button>
      </div>

      {/* Main Split View */}
      <div className="flex-1 min-h-0 max-w-7xl w-full mx-auto p-3 sm:p-5 grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-5">
        <aside className="hidden lg:block rounded-3xl bg-white dark:bg-brand-900/80 border border-brand-800/12 dark:border-brand-200/15 shadow-editorial overflow-hidden">
          <SidebarContent
            knowledge={knowledge}
            knowledgeLoading={knowledgeLoading}
            knowledgeError={knowledgeError}
            reloadKnowledge={reloadKnowledge}
          />
        </aside>

        <main className="min-h-0 h-full">
          <ChatWindow variant="full" />
        </main>
      </div>

      {/* Mobile Info Drawer */}
      {mobileInfoOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileInfoOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-[85vw] h-full bg-white dark:bg-brand-900 shadow-panel flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b border-brand-800/10 dark:border-brand-200/10">
              <span className="font-display font-semibold text-sm">Institute Details</span>
              <button
                type="button"
                onClick={() => setMobileInfoOpen(false)}
                aria-label="Close institute details"
                className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 min-h-0">
              <SidebarContent
                knowledge={knowledge}
                knowledgeLoading={knowledgeLoading}
                knowledgeError={knowledgeError}
                reloadKnowledge={reloadKnowledge}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
