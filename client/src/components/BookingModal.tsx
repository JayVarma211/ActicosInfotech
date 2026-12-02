import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, X } from 'lucide-react';
import { LEGAL_DOCUMENTS } from '../data/acticosData';
import { postApi } from '../utils/api';

interface BookingModalProps {
  isOpen: boolean;
  initialTopic: string;
  onClose: () => void;
}

export function BookingModal({ isOpen, initialTopic, onClose }: BookingModalProps) {
  const [topic, setTopic] = useState(initialTopic);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [timeline, setTimeline] = useState('Within 30 days');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setTopic(initialTopic || 'Platform Demo');
    setSubmitted(false);
    setError(null);
  }, [initialTopic, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please provide a valid work email address.');
      return;
    }

    try {
      setSubmitting(true);
      await postApi('/demos', {
        focusArea: topic,
        fullName: name.trim(),
        workEmail: email.trim(),
        company: company.trim(),
        notes: timeline ? `Target Timeline: ${timeline}` : '',
        source: 'booking-modal',
      });
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to submit request. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080B12]/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-lg rounded-2xl bg-[#0F1420] border border-white/10/10 p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
          <div>
            <p className="font-mono text-xs text-[#529d44] uppercase tracking-wider mb-1">
              Acticos Solutions Desk
            </p>
            <h3 id="booking-modal-title" className="text-xl font-bold text-[#0B0F17]">
              Schedule a Discovery Session
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 rounded-lg border border-slate-900/10 flex items-center justify-center text-slate-500 hover:text-[#0B0F17] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-[#0B0F17]">Session Request Confirmed</h4>
            <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
              We have logged your request for{' '}
              <span className="font-semibold text-[#0B0F17]">{topic}</span> ({timeline}).
              Calendar slots have been sent to{' '}
              <span className="font-semibold text-[#0B0F17]">{email}</span>.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-6 py-2.5 rounded-full bg-white text-[#080B12] text-sm font-semibold hover:bg-[#a8e223] transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            {error && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700"
              >
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="modal-topic"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Area of Interest
              </label>
              <input
                id="modal-topic"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#080B12] border border-white/15 text-sm text-white focus:outline-none focus:border-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="modal-name"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ananya Deshmukh"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#080B12] border border-white/15 text-sm text-white focus:outline-none focus:border-white"
                />
              </div>
              <div>
                <label
                  htmlFor="modal-email"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Work Email *
                </label>
                <input
                  id="modal-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ananya@company.com"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#080B12] border border-white/15 text-sm text-white focus:outline-none focus:border-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="modal-company"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Company
                </label>
                <input
                  id="modal-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Organization name"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#080B12] border border-white/15 text-sm text-white focus:outline-none focus:border-white"
                />
              </div>
              <div>
                <label
                  htmlFor="modal-timeline"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Target Timeline
                </label>
                <select
                  id="modal-timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#080B12] border border-white/15 text-sm text-white focus:outline-none focus:border-white"
                >
                  <option value="Immediate (Next 2 weeks)">Immediate (Next 2 weeks)</option>
                  <option value="Within 30 days">Within 30 days</option>
                  <option value="This quarter">This quarter</option>
                  <option value="Exploratory">Exploratory</option>
                </select>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-full text-sm font-medium text-slate-600 hover:text-[#0B0F17] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2.5 rounded-full bg-white text-[#080B12] text-sm font-semibold hover:bg-slate-200 disabled:opacity-60 transition-colors cursor-pointer"
              >
                {submitting ? 'Sending...' : 'Request Walkthrough'}
              </button>
            </div>
          </form>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface LegalModalProps {
  docKey: 'privacy' | 'terms' | 'cookies' | null;
  onClose: () => void;
}

export function LegalModal({ docKey, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docKey) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [docKey, onClose]);

  const doc = docKey ? LEGAL_DOCUMENTS[docKey] : null;

  return (
    <AnimatePresence>
      {doc && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080B12]/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-lg rounded-2xl bg-[#0F1420] border border-white/10/10 p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
          <div>
            <p className="font-mono text-xs text-slate-400 mb-1">{doc.updated}</p>
            <h3 id="legal-modal-title" className="text-xl font-bold text-[#0B0F17]">
              {doc.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal policy"
            className="w-10 h-10 rounded-lg border border-slate-900/10 flex items-center justify-center text-slate-500 hover:text-[#0B0F17] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 space-y-3 text-sm text-slate-600 leading-relaxed">
          {doc.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-white text-[#080B12] text-sm font-semibold hover:bg-[#a8e223] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
