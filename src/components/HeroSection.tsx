import { useState } from 'react';
import { ArrowDownRight, FileText } from 'lucide-react';
import { HERO_STUDIO_IMAGE } from '../data/naoData';

interface HeroSectionProps {
  onOpenBioStudio: () => void;
}

const PRACTICE_PILLARS = [
  {
    index: '01',
    title: 'Software & Applied AI',
    detail: 'Interactive systems, agentic tools & programming',
  },
  {
    index: '02',
    title: '3D, AR & Visualisation',
    detail: 'Spatial geometry, shaders & creative coding',
  },
  {
    index: '03',
    title: 'Human Behaviour & UX',
    detail: 'Cognitive ergonomics, learning & digital art',
  },
  {
    index: '04',
    title: 'History & First Principles',
    detail: 'Technical research, philosophy & ancient knowledge',
  },
];

export function HeroSection({ onOpenBioStudio }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="about" className="border-b border-[#E4E2DC]">
      <div className="mx-auto max-w-[1200px] px-6 py-14 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium text-[#52524E]">
                Creative Technologist <span aria-hidden="true">·</span> Digital Artist{' '}
                <span aria-hidden="true">·</span> Technology Explorer
              </p>

              <h1 className="mt-5 font-display text-[clamp(2.5rem,4.4vw,4rem)] font-bold leading-[1.06] tracking-tight text-[#111110] text-balance">
                Think Beyond. Create Reality.
              </h1>

              <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-[#3F3F3B]">
                I explore the intersection of technology, engineering, art, design, and human
                behaviour—studying how systems work, visualising complex ideas, and turning
                research-driven curiosity into working digital prototypes.
              </p>

              <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-[#52524E]">
                My practice bridges modern software development, AI, 3D visualisation, AR, and
                creative coding with psychology, philosophy, and historical knowledge.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#explorations"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E40AF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <span>Explore Works</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenBioStudio}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D6D3CB] bg-white px-5 py-2.5 text-sm font-medium text-[#111110] transition-colors duration-150 hover:border-[#111110] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <FileText className="h-4 w-4 text-[#52524E]" aria-hidden="true" />
                <span>Bio &amp; README Studio</span>
              </button>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6">
            <div className="relative h-72 overflow-hidden rounded-2xl border border-[#E4E2DC] bg-[#1D1D1B] sm:h-96 lg:h-full lg:min-h-[420px]">
              {!imageError ? (
                <img
                  src={HERO_STUDIO_IMAGE}
                  alt="NAO creative technology studio workspace with geometric sketches, prism light refraction, and rotary dial"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between bg-[#1A1A18] p-8 text-[#F7F6F2]">
                  <span className="font-mono text-xs text-[#A1A19A]">Studio Archive</span>
                  <p className="font-display text-2xl font-semibold">
                    Where curiosity, geometry, and computation meet.
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-6">
                <p className="text-xs font-medium text-white/90">
                  Studio Desk Study <span aria-hidden="true">·</span> Light, Geometry &amp; Tactile Computation
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-Column Practice Pillars Strip */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E4E2DC] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {PRACTICE_PILLARS.map((pillar) => (
            <div key={pillar.index} className="flex flex-col gap-1.5">
              <span className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                {pillar.index}
              </span>
              <h2 className="font-display text-base font-semibold text-[#111110]">
                {pillar.title}
              </h2>
              <p className="text-sm text-[#52524E]">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
