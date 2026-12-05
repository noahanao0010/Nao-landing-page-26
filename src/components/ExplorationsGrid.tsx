import { useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  DISCIPLINE_FILTERS,
  EXPLORATIONS,
  type ExplorationCategory,
  type ExplorationItem,
} from '../data/naoData';
import { filterExplorations } from '../utils/portfolioLogic';

interface ExplorationsGridProps {
  onSelectExploration: (item: ExplorationItem) => void;
}

export function ExplorationsGrid({ onSelectExploration }: ExplorationsGridProps) {
  const [activeCategory, setActiveCategory] = useState<ExplorationCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filtered = filterExplorations(EXPLORATIONS, activeCategory, searchQuery);

  return (
    <section id="explorations" className="border-b border-[#E4E2DC]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-[#1D4ED8]">Selected Explorations</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111110]">
              Prototypes, Visual Studies &amp; Systems
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <label htmlFor="exploration-search" className="sr-only">
                Search explorations
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B6A64]"
                aria-hidden="true"
              />
              <input
                id="exploration-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by keyword..."
                className="w-full rounded-lg border border-[#D6D3CB] bg-white py-2 pl-9 pr-8 text-sm text-[#111110] placeholder:text-[#787770] focus:border-[#1D4ED8] focus:outline-none sm:w-56"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B6A64] hover:text-[#111110]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Discipline Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E2DC] pb-4">
          <div
            role="tablist"
            aria-label="Filter explorations by discipline"
            className="flex flex-wrap items-center gap-1.5"
          >
            {DISCIPLINE_FILTERS.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                    active
                      ? 'bg-[#111110] text-white'
                      : 'bg-transparent text-[#52524E] hover:bg-[#EAE8E1] hover:text-[#111110]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs text-[#52524E] tabular-nums" data-testid="explorations-count">
            {filtered.length} {filtered.length === 1 ? 'study' : 'studies'}
          </p>
        </div>

        {/* Bento Grid or Empty State */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#E4E2DC] bg-white p-12 text-center">
            <h3 className="font-display text-lg font-semibold text-[#111110]">
              No matching explorations found
            </h3>
            <p className="mt-2 text-sm text-[#52524E]">
              Try clearing your keyword filter or switching back to all disciplines.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="mt-5 rounded-lg bg-[#111110] px-4 py-2 text-sm font-medium text-white hover:bg-[#1D4ED8]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => {
              const isWide = item.featured && activeCategory === 'All' && !searchQuery && idx === 0;
              const hasImage = Boolean(item.image) && !failedImages[item.id];

              return (
                <article
                  key={item.id}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-[#E4E2DC] bg-white transition-colors duration-150 hover:border-[#111110] ${
                    isWide ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  {item.image ? (
                    <div
                      className={`overflow-hidden border-b border-[#E4E2DC] bg-[#181816] ${
                        isWide ? 'aspect-[16/9] lg:aspect-[2/1]' : 'aspect-[4/3]'
                      }`}
                    >
                      {hasImage ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-end bg-[#1D1D1B] p-6 text-white">
                          <span className="font-display text-lg font-medium">{item.title}</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex aspect-[4/3] flex-col justify-between border-b border-[#E4E2DC] bg-[#FAF9F6] p-6">
                      <span className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                        Field Monograph
                      </span>
                      <p className="font-display text-xl font-semibold leading-snug text-[#111110]">
                        “Interfaces feel natural when spatial rhythm matches how human attention
                        moves.”
                      </p>
                      <span className="text-xs text-[#6B6A64]">
                        Research Note <span aria-hidden="true">·</span> {item.year}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#52524E] min-w-0">
                        <span className="font-medium text-[#1D4ED8] whitespace-nowrap shrink-0">
                          {item.category}
                        </span>
                        <span aria-hidden="true" className="shrink-0">·</span>
                        <span className="font-mono tabular-nums whitespace-nowrap shrink-0">
                          {item.year}
                        </span>
                        <span aria-hidden="true" className="shrink-0">·</span>
                        <span className="truncate">{item.medium}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-[#111110]">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#52524E]">{item.summary}</p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#EFECE4] pt-4">
                      <span className="text-xs text-[#6B6A64] truncate pr-4">
                        {item.disciplines.join(' · ')}
                      </span>

                      <button
                        type="button"
                        onClick={() => onSelectExploration(item)}
                        aria-label={`Inspect ${item.title}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111110] transition-colors duration-150 hover:text-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                      >
                        <span>Inspect</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
