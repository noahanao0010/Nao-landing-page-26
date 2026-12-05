import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ExplorationItem } from '../data/naoData';

interface ExplorationModalProps {
  item: ExplorationItem | null;
  onClose: () => void;
}

export function ExplorationModal({ item, onClose }: ExplorationModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="exploration-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E4E2DC] bg-[#F7F6F2] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E4E2DC] px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-[#52524E]">
            <span className="font-medium text-[#1D4ED8]">{item.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{item.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close exploration detail"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6D3CB] bg-white text-[#111110] hover:border-[#111110] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {item.image && (
          <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#E4E2DC] bg-[#181816]">
            <img
              src={item.image}
              alt={item.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="p-6 sm:p-8">
          <h3
            id="exploration-modal-title"
            className="font-display text-2xl font-bold tracking-tight text-[#111110] sm:text-3xl"
          >
            {item.title}
          </h3>

          <p className="mt-2 text-sm text-[#52524E]">{item.medium}</p>

          <p className="mt-5 text-base leading-relaxed text-[#262624]">{item.description}</p>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#E4E2DC] pt-6 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-medium text-[#6B6A64]">Disciplines Connected</h4>
              <p className="mt-1.5 text-sm font-medium text-[#111110]">
                {item.disciplines.join(' · ')}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-medium text-[#6B6A64]">Outcome</h4>
              <p className="mt-1.5 text-sm text-[#3F3F3B]">{item.outcome}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
