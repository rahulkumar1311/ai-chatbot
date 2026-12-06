import { Link } from 'react-router-dom';
import { ArrowRight, Award, Clock, GraduationCap, MapPin, MessageSquare, Moon, RefreshCw, Sun, Users } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import { BotMascotIcon } from './MessageBubble';

function HeroSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8 animate-pulse">
      <div className="h-6 w-52 rounded-full bg-brand-800/15 dark:bg-brand-200/15" />
      <div className="h-14 w-3/4 rounded-2xl bg-brand-800/15 dark:bg-brand-200/15" />
      <div className="h-6 w-2/3 rounded-xl bg-brand-800/10 dark:bg-brand-200/10" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
        {[1, 2, 3].map((n) => (
          <div key={n} className="h-28 rounded-2xl bg-white/70 dark:bg-brand-900/50 border border-brand-800/10" />
        ))}
      </div>
    </div>
  );
}

const BADGE_ICONS = [Award, Users, GraduationCap];

export default function Hero() {
  const { knowledge, knowledgeLoading, knowledgeError, reloadKnowledge, setIsWidgetOpen, darkMode, toggleDarkMode } = useChat();
  const { institute, courses = [], batches, contact, faculty = [] } = knowledge || {};

  return (
    <div className="min-h-screen paper-grid-bg flex flex-col">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-30 backdrop-blur-md bg-ivory-50/85 dark:bg-brand-950/85 border-b border-brand-800/10 dark:border-brand-200/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <BotMascotIcon className="w-9 h-9 rounded-xl shadow-sm shrink-0" />
            <div className="min-w-0">
              {knowledgeLoading && !institute ? (
                <div className="h-4 w-32 rounded bg-brand-800/15 dark:bg-brand-200/15 animate-pulse" />
              ) : (
                <p className="font-display font-semibold text-base sm:text-lg text-brand-950 dark:text-ivory-50 truncate">
                  {institute?.name || 'Institute Portal'}
                </p>
              )}
              {institute?.city && (
                <p className="text-[11px] text-brand-800/70 dark:text-brand-200/70 truncate">
                  {institute.city}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/chat"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-brand-900 dark:text-ivory-50 border border-brand-800/15 dark:border-brand-200/20 hover:border-amber-500 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>{institute?.secondaryCta || 'Full Chat View'}</span>
            </Link>
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-xl border border-brand-800/15 dark:border-brand-200/20 text-brand-900 dark:text-ivory-50 hover:bg-brand-800/5 dark:hover:bg-white/10 transition-colors"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {knowledgeLoading && !knowledge ? (
          <HeroSkeleton />
        ) : knowledgeError && !knowledge ? (
          <div className="max-w-xl mx-auto px-4 py-20 text-center">
            <div className="p-6 rounded-3xl bg-white dark:bg-brand-900 border border-brand-800/15 dark:border-brand-200/15 shadow-editorial">
              <p className="font-display text-xl font-semibold text-brand-950 dark:text-ivory-50">
                Institute server offline
              </p>
              <p className="mt-2 text-sm text-brand-800/75 dark:text-brand-200/75">
                {knowledgeError}
              </p>
              <button
                type="button"
                onClick={reloadKnowledge}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-brand-800 hover:bg-brand-700 text-ivory-50 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Retry Connection</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Hero Section */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-12">
              <div className="max-w-3xl">
                {institute?.heroBadge && (
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    {institute.heroBadge}
                  </span>
                )}

                <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight text-brand-950 dark:text-ivory-50 leading-[1.12]">
                  {institute?.name}
                  <span className="block text-brand-600 dark:text-amber-400 mt-1 text-2xl sm:text-3xl lg:text-4xl font-medium">
                    {institute?.city}
                  </span>
                </h1>

                <p className="mt-4 text-base sm:text-lg text-brand-800/80 dark:text-brand-200/80 leading-relaxed max-w-2xl">
                  {institute?.tagline}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => setIsWidgetOpen(true)}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm sm:text-base font-semibold bg-brand-900 hover:bg-brand-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-ivory-50 dark:text-brand-950 shadow-editorial transition-all hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{institute?.heroCta || 'Chat karke fees jaano'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <Link
                    to="/chat"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-semibold bg-white dark:bg-brand-900 text-brand-950 dark:text-ivory-50 border border-brand-800/15 dark:border-brand-200/20 hover:border-amber-500 transition-colors"
                  >
                    <span>Open Full-Page Chat</span>
                  </Link>
                </div>
              </div>

              {/* 3 Trust Badges */}
              {institute?.trustBadges?.length > 0 && (
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {institute.trustBadges.map((badge, index) => {
                    const Icon = BADGE_ICONS[index % BADGE_ICONS.length];
                    return (
                      <div key={badge.label} className="p-5 rounded-2xl bg-white/90 dark:bg-brand-900/75 border border-brand-800/12 dark:border-brand-200/15 shadow-sm hover:border-amber-500/40 transition-colors">
                        <div className="flex items-center gap-2.5 text-brand-700 dark:text-amber-400">
                          <span className="p-2 rounded-xl bg-brand-50 dark:bg-brand-800/70"><Icon className="w-4 h-4" /></span>
                          <span className="text-xs font-semibold uppercase tracking-wider opacity-80">{badge.label}</span>
                        </div>
                        <p className="mt-3 font-display text-xl font-semibold text-brand-950 dark:text-ivory-50">{badge.value}</p>
                        <p className="mt-1 text-xs text-brand-800/75 dark:text-brand-200/75">{badge.detail}</p>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Courses & Timings Overview (from knowledge.json) */}
            {courses.length > 0 && (
              <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-brand-950 dark:text-ivory-50">
                      Courses &amp; Monthly Fee Structure
                    </h2>
                    {batches?.scheduleNote && (
                      <p className="mt-1 text-sm text-brand-800/75 dark:text-brand-200/75">
                        {batches.scheduleNote}
                      </p>
                    )}
                  </div>
                  {batches?.slots?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {batches.slots.map((slot) => (
                        <span
                          key={slot.name}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-white dark:bg-brand-900 border border-brand-800/12 dark:border-brand-200/15"
                        >
                          <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                          <span>{slot.name}: {slot.timing}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {courses.map((course) => (
                    <article
                      key={course.id}
                      className="flex flex-col justify-between p-6 rounded-3xl bg-white dark:bg-brand-900/80 border border-brand-800/12 dark:border-brand-200/15 shadow-sm"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-display text-lg font-semibold text-brand-950 dark:text-ivory-50">{course.name}</h3>
                          <span className="shrink-0 px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-500/15 text-amber-800 dark:text-amber-300">{course.feeMonthly}</span>
                        </div>
                        <p className="mt-2 text-xs text-brand-800/70 dark:text-brand-200/70">{course.subjects?.join(' • ')}</p>
                        <ul className="mt-4 space-y-1.5 text-xs text-brand-900/85 dark:text-ivory-100/85">
                          {course.highlights?.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-600 dark:bg-amber-400 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <button type="button" onClick={() => setIsWidgetOpen(true)} className="mt-5 w-full py-2.5 rounded-xl text-xs font-semibold border border-brand-800/15 dark:border-brand-200/20 hover:bg-brand-900 hover:text-ivory-50 dark:hover:bg-amber-500 dark:hover:text-brand-950 transition-colors">
                        Ask about this batch
                      </button>
                    </article>
                  ))}
                </div>

                {/* Faculty & Address Bar */}
                {(faculty.length > 0 || contact?.address) && (
                  <div className="mt-6 p-5 rounded-2xl bg-brand-900 text-ivory-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="text-xs sm:text-sm space-y-1">
                      <p className="font-semibold text-amber-300">
                        Experienced Faculty ({faculty.length} Mentors)
                      </p>
                      <p className="text-brand-100/85">
                        {faculty.map((f) => `${f.name} (${f.subject})`).join(' • ')}
                      </p>
                    </div>
                    {contact?.address && (
                      <div className="flex items-start gap-2 text-xs text-brand-100/90 shrink-0 max-w-xs">
                        <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <span>{contact.address} • {contact.officeHours}</span>
                      </div>
                    )}
                  </div>
                )}
              </section>
            )}
          </>
        )}
      </main>

      <footer className="border-t border-brand-800/10 dark:border-brand-200/10 py-5 px-4 text-center text-xs text-brand-800/65 dark:text-brand-200/65">
        <p>Demo website — sample data</p>
      </footer>
    </div>
  );
}
