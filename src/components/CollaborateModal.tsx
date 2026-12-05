import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { validateCollaborateForm } from '../utils/portfolioLogic';

interface CollaborateModalProps {
  open: boolean;
  onClose: () => void;
}

const COLLABORATION_TOPICS = [
  'Creative Technology & Prototyping',
  '3D Visualisation & AR Experience',
  'AI & Interactive Systems',
  'UI/UX & Research Collaboration',
];

export function CollaborateModal({ open, onClose }: CollaborateModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [focus, setFocus] = useState(COLLABORATION_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedNote, setSubmittedNote] = useState<{
    name: string;
    focus: string;
  } | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateCollaborateForm({ name, email, focus, message });
    if (!result.valid) {
      setErrors(result.errors as Record<string, string>);
      return;
    }
    setErrors({});
    setSubmittedNote({ name: name.trim(), focus });
  };

  const handleResetAndClose = () => {
    setSubmittedNote(null);
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="collaborate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#E4E2DC] bg-[#F7F6F2] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E4E2DC] bg-white px-6 py-4">
          <h3
            id="collaborate-modal-title"
            className="font-display text-lg font-bold text-[#111110]"
          >
            Collaborate with NAO
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close collaborate dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6D3CB] bg-white text-[#111110] hover:border-[#111110] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          {submittedNote ? (
            <div className="space-y-4 py-4 text-center" data-testid="collaborate-confirmation">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#1D4ED8]" aria-hidden="true" />
              <h4 className="font-display text-xl font-bold text-[#111110]">
                Note prepared, {submittedNote.name}
              </h4>
              <p className="text-sm leading-relaxed text-[#52524E]">
                Your inquiry regarding <span className="font-medium text-[#111110]">{submittedNote.focus}</span> has been
                recorded in this session.
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-2 rounded-lg bg-[#111110] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1D4ED8]"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="collab-name" className="block text-sm font-medium text-[#111110]">
                  Name
                </label>
                <input
                  id="collab-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-lg border border-[#D6D3CB] bg-white px-3.5 py-2 text-sm text-[#111110] focus:border-[#1D4ED8] focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1 text-xs font-medium text-[#B91C1C]" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="collab-email" className="block text-sm font-medium text-[#111110]">
                  Email
                </label>
                <input
                  id="collab-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="mt-1.5 w-full rounded-lg border border-[#D6D3CB] bg-white px-3.5 py-2 text-sm text-[#111110] focus:border-[#1D4ED8] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-[#B91C1C]" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="collab-focus" className="block text-sm font-medium text-[#111110]">
                  Focus Area
                </label>
                <select
                  id="collab-focus"
                  value={focus}
                  onChange={(e) => setFocus(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#D6D3CB] bg-white px-3.5 py-2 text-sm text-[#111110] focus:border-[#1D4ED8] focus:outline-none"
                >
                  {COLLABORATION_TOPICS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
                {errors.focus && (
                  <p className="mt-1 text-xs font-medium text-[#B91C1C]" role="alert">
                    {errors.focus}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="collab-message" className="block text-sm font-medium text-[#111110]">
                  Project or Idea Note
                </label>
                <textarea
                  id="collab-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share what you are exploring or building..."
                  className="mt-1.5 w-full rounded-lg border border-[#D6D3CB] bg-white px-3.5 py-2 text-sm text-[#111110] focus:border-[#1D4ED8] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs font-medium text-[#B91C1C]" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-[#D6D3CB] bg-white px-4 py-2 text-sm font-medium text-[#111110] hover:border-[#111110]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#1D4ED8] px-5 py-2 text-sm font-medium text-white hover:bg-[#1E40AF]"
                >
                  Send Note
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
