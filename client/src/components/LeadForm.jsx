import { useState } from 'react';
import { CheckCircle2, PhoneCall, X } from 'lucide-react';
import { useChat } from '../context/ChatContext';

export default function LeadForm({ source = 'chat' }) {
  const { knowledge, leadStatus, showLeadSuccess, submitLead, dismissLeadForm } = useChat();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [courseInterest, setCourseInterest] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const courses = knowledge?.courses || [];

  if (leadStatus === 'submitted' && showLeadSuccess) {
    return (
      <div className="animate-message-in my-2 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-600/25 dark:border-emerald-400/25 text-emerald-950 dark:text-emerald-100 shadow-sm">
        <div className="flex items-start gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed">
            <p className="font-semibold text-sm">Callback Request Saved</p>
            <p className="mt-0.5 opacity-90">
              {successMsg || 'Dhanyavaad! Hamare counsellor jald hi aapse sampark karenge.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (leadStatus !== 'idle') return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError('');
    const digits = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setFormError('Kripya apna naam darj karein.');
      return;
    }
    if (digits.length < 10 || digits.length > 13) {
      setFormError('Kripya sahi 10-digit mobile number dein.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitLead({
        name: name.trim(),
        phone: phone.trim(),
        courseInterest,
        source,
      });
      setSuccessMsg(res.message);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="animate-message-in my-2 p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-ivory-50 dark:from-brand-900 dark:to-brand-950 border border-amber-500/35 dark:border-amber-400/30 shadow-sm">
      <div className="flex items-start justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-300">
            <PhoneCall className="w-4 h-4" />
          </span>
          <p className="text-xs font-semibold text-brand-950 dark:text-ivory-50 leading-snug">
            Counsellor se baat karne ke liye apna naam aur mobile number dein
          </p>
        </div>
        <button
          type="button"
          onClick={dismissLeadForm}
          aria-label="Dismiss callback form"
          className="p-1 rounded-lg text-brand-800/50 hover:text-brand-950 dark:text-brand-200/60 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Student / Parent Name"
          aria-label="Your name"
          required
          className="w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-brand-950/90 border border-brand-800/15 dark:border-brand-200/20 text-brand-950 dark:text-ivory-50 placeholder:text-brand-800/45 dark:placeholder:text-brand-200/45 focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Mobile Number (e.g. 9876543210)"
            aria-label="Mobile number"
            required
            className="flex-1 px-3 py-2 text-xs rounded-xl bg-white dark:bg-brand-950/90 border border-brand-800/15 dark:border-brand-200/20 text-brand-950 dark:text-ivory-50 placeholder:text-brand-800/45 dark:placeholder:text-brand-200/45 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          {courses.length > 0 && (
            <select
              value={courseInterest}
              onChange={(e) => setCourseInterest(e.target.value)}
              aria-label="Course interest"
              className="sm:w-40 px-2.5 py-2 text-xs rounded-xl bg-white dark:bg-brand-950/90 border border-brand-800/15 dark:border-brand-200/20 text-brand-950 dark:text-ivory-50 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="">Course (optional)</option>
              {courses.map((course) => (
                <option key={course.id} value={course.name}>
                  {course.name}
                </option>
              ))}
            </select>
          )}
        </div>

        {formError && (
          <p className="text-[11px] font-medium text-red-700 dark:text-red-300" role="alert">
            {formError}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-2 px-3 rounded-xl text-xs font-semibold bg-brand-800 hover:bg-brand-700 dark:bg-amber-500 dark:hover:bg-amber-400 text-ivory-50 dark:text-brand-950 transition-colors disabled:opacity-60"
        >
          {submitting ? 'Saving...' : 'Request Free Callback'}
        </button>
      </form>
    </div>
  );
}
