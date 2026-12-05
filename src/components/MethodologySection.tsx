import { useState } from 'react';
import {
  AREAS_OF_INTEREST,
  PROCESS_STAGES,
  type InterestDomain,
  type ProcessStage,
} from '../data/naoData';

export function MethodologySection() {
  const [activeStage, setActiveStage] = useState<ProcessStage>(PROCESS_STAGES[0]);
  const [activeInterest, setActiveInterest] = useState<InterestDomain>(AREAS_OF_INTEREST[0]);

  return (
    <section id="process" className="border-b border-[#E4E2DC] bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-20">
        {/* Part A: Research-Driven Approach */}
        <div>
          <p className="text-sm font-medium text-[#1D4ED8]">How Ideas Become Prototypes</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111110]">
            Curiosity, Experimentation &amp; Iterative Craft
          </h2>
          <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-[#52524E]">
            Every project follows a research-led cycle: understanding the problem deeply, studying
            existing systems across disciplines, visualising possibilities, building a working
            prototype, and refining through observation.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div
              role="tablist"
              aria-label="Research and prototyping stages"
              className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-7"
            >
              {PROCESS_STAGES.map((stage) => {
                const selected = stage.index === activeStage.index;
                return (
                  <button
                    key={stage.index}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveStage(stage)}
                    className={`flex flex-col items-start rounded-xl border p-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                      selected
                        ? 'border-[#111110] bg-[#111110] text-[#F7F6F2]'
                        : 'border-[#E4E2DC] bg-[#FAF9F6] text-[#111110] hover:border-[#A8A69E]'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        selected ? 'text-[#93C5FD]' : 'text-[#1D4ED8]'
                      }`}
                    >
                      {stage.index}
                    </span>
                    <span className="mt-1 font-display text-base font-semibold">
                      {stage.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              aria-label={`Stage ${activeStage.index}: ${activeStage.title}`}
              className="flex flex-col justify-between rounded-2xl border border-[#E4E2DC] bg-[#FAF9F6] p-7 lg:col-span-5"
            >
              <div>
                <p className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                  Stage {activeStage.index} <span aria-hidden="true">/</span> 06
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#111110]">
                  {activeStage.title}
                </h3>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#262624]">
                  {activeStage.summary}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#52524E]">
                  {activeStage.detail}
                </p>
              </div>

              <div className="mt-6 border-t border-[#E4E2DC] pt-4 text-xs text-[#52524E]">
                Primary output: <span className="font-medium text-[#111110]">{activeStage.artifact}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Part B: 9 Areas of Interest */}
        <div id="interests" className="mt-20 border-t border-[#E4E2DC] pt-16">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-medium text-[#1D4ED8]">Interdisciplinary Map</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111110]">
                Areas of Interest
              </h2>
            </div>
            <p className="max-w-[46ch] text-sm text-[#52524E]">
              Select any domain to inspect how it connects across engineering, visual culture, and
              human inquiry.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="divide-y divide-[#E4E2DC] border-y border-[#E4E2DC] lg:col-span-7">
              {AREAS_OF_INTEREST.map((domain) => {
                const active = domain.id === activeInterest.id;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    onClick={() => setActiveInterest(domain)}
                    aria-pressed={active}
                    className={`flex w-full items-center justify-between gap-4 px-3 py-3.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                      active ? 'bg-[#F1EFE9]' : 'hover:bg-[#FAF9F6]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="font-mono text-xs text-[#1D4ED8] tabular-nums shrink-0">
                        {domain.number}
                      </span>
                      <span
                        className={`font-display text-base truncate ${
                          active ? 'font-semibold text-[#111110]' : 'font-medium text-[#3F3F3B]'
                        }`}
                      >
                        {domain.title}
                      </span>
                    </div>
                    <span className="text-xs text-[#6B6A64] whitespace-nowrap shrink-0">
                      {active ? 'Selected' : 'Inspect'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#E4E2DC] bg-[#FAF9F6] p-7 lg:col-span-5">
              <div>
                <p className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                  Domain {activeInterest.number}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#111110]">
                  {activeInterest.title}
                </h3>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#262624]">
                  {activeInterest.intersection}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#52524E]">
                  {activeInterest.notes}
                </p>
              </div>

              <div className="mt-6 border-t border-[#E4E2DC] pt-4 text-xs text-[#52524E]">
                Methods: <span className="font-medium text-[#111110]">{activeInterest.methods.join(' · ')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
