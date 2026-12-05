import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import {
  formatBioOutput,
  type BioEdition,
  type BioPlatform,
  type TaglineChoice,
} from '../utils/bioFormatter';

interface BioStudioModalProps {
  open: boolean;
  onClose: () => void;
}

const EDITIONS: Array<{ id: BioEdition; label: string }> = [
  { id: 'synthesized', label: 'Synthesized (Recommended)' },
  { id: 'draft2', label: 'Draft 2 (Creative & Visual)' },
  { id: 'draft1', label: 'Draft 1 (Research Builder)' },
];

const PLATFORMS: Array<{ id: BioPlatform; label: string }> = [
  { id: 'github', label: 'GitHub README' },
  { id: 'linkedin', label: 'LinkedIn About' },
  { id: 'portfolio', label: 'Portfolio Lead' },
];

export function BioStudioModal({ open, onClose }: BioStudioModalProps) {
  const [edition, setEdition] = useState<BioEdition>('synthesized');
  const [platform, setPlatform] = useState<BioPlatform>('github');
  const [includeInterestsList, setIncludeInterestsList] = useState(true);
  const [taglineChoice, setTaglineChoice] = useState<TaglineChoice>('beyond');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const output = formatBioOutput(edition, platform, {
    includeInterestsList,
    taglineChoice,
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bio-studio-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E4E2DC] bg-[#F7F6F2] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E4E2DC] bg-white px-6 py-4">
          <div>
            <h3
              id="bio-studio-title"
              className="font-display text-lg font-bold text-[#111110]"
            >
              NAO Bio &amp; README Studio
            </h3>
            <p className="text-xs text-[#52524E]">
              Compare bio editions, remove repetition, and copy formatted copy for GitHub or LinkedIn.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Bio Studio"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6D3CB] bg-white text-[#111110] hover:border-[#111110] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
          {/* Controls Sidebar */}
          <div className="space-y-6 border-b border-[#E4E2DC] bg-[#FAF9F6] p-6 lg:col-span-5 lg:border-r lg:border-b-0">
            <div>
              <p className="text-xs font-medium text-[#52524E]">Copy Edition</p>
              <div className="mt-2 flex flex-col gap-1.5">
                {EDITIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setEdition(item.id)}
                    aria-pressed={edition === item.id}
                    className={`rounded-lg border px-3.5 py-2 text-left text-sm font-medium transition-colors duration-150 ${
                      edition === item.id
                        ? 'border-[#111110] bg-[#111110] text-white'
                        : 'border-[#E4E2DC] bg-white text-[#111110] hover:border-[#A8A69E]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-[#52524E]">Target Format</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {PLATFORMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPlatform(item.id)}
                    aria-pressed={platform === item.id}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap ${
                      platform === item.id
                        ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                        : 'border-[#E4E2DC] bg-white text-[#111110] hover:border-[#A8A69E]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-[#52524E]">Closing Tagline</p>
              <div className="mt-2 flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => setTaglineChoice('beyond')}
                  aria-pressed={taglineChoice === 'beyond'}
                  className={`rounded-lg border px-3 py-2 text-left text-xs font-medium ${
                    taglineChoice === 'beyond'
                      ? 'border-[#111110] bg-white text-[#111110]'
                      : 'border-[#E4E2DC] bg-transparent text-[#52524E]'
                  }`}
                >
                  Think Beyond. Create Reality.
                </button>
                <button
                  type="button"
                  onClick={() => setTaglineChoice('evolve')}
                  aria-pressed={taglineChoice === 'evolve'}
                  className={`rounded-lg border px-3 py-2 text-left text-xs font-medium ${
                    taglineChoice === 'evolve'
                      ? 'border-[#111110] bg-white text-[#111110]'
                      : 'border-[#E4E2DC] bg-transparent text-[#52524E]'
                  }`}
                >
                  Think. Explore. Build. Evolve.
                </button>
              </div>
            </div>

            {platform !== 'portfolio' && (
              <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#111110]">
                <input
                  type="checkbox"
                  checked={includeInterestsList}
                  onChange={(e) => setIncludeInterestsList(e.target.checked)}
                  className="h-4 w-4 accent-[#1D4ED8]"
                />
                <span>Include 9 Areas of Interest list</span>
              </label>
            )}
          </div>

          {/* Live Output Preview */}
          <div className="flex flex-col justify-between bg-white p-6 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#52524E]">
                  {platform === 'github' ? 'README.md' : 'Formatted Text'}
                </span>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#111110] px-3.5 py-1.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Bio</span>
                    </>
                  )}
                </button>
              </div>

              <pre
                data-testid="bio-studio-preview"
                className="mt-4 max-h-[420px] overflow-y-auto whitespace-pre-wrap rounded-xl border border-[#E4E2DC] bg-[#FAF9F6] p-5 font-mono text-xs leading-relaxed text-[#111110]"
              >
                {output}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
