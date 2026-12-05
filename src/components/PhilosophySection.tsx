import { FileText, ArrowUpRight } from 'lucide-react';

interface PhilosophySectionProps {
  onOpenBioStudio: () => void;
  onOpenCollaborate: () => void;
}

export function PhilosophySection({
  onOpenBioStudio,
  onOpenCollaborate,
}: PhilosophySectionProps) {
  return (
    <section id="philosophy" className="border-b border-[#E4E2DC] bg-[#F7F6F2]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#1D4ED8]">Personal Philosophy</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111110] text-balance">
              Creativity and engineering become stronger together.
            </h2>
          </div>

          <div className="lg:col-span-7">
            <blockquote className="font-display text-xl font-medium leading-relaxed text-[#111110] sm:text-2xl">
              “I believe meaningful innovation comes from connecting knowledge across disciplines,
              questioning conventional approaches, and turning curiosity into practical, human
              outcomes.”
            </blockquote>

            <p className="mt-6 text-[15px] leading-relaxed text-[#52524E]">
              I value independent learning, experimentation, critical thinking, and the craft of
              visualising complex ideas until anyone can explore, interact with, and learn from them.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#E4E2DC] pt-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium text-[#6B6A64]">Creative Identity</p>
                <p className="mt-1 font-display text-lg font-semibold text-[#111110]">
                  Think Beyond. Create Reality.
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#6B6A64]">Research Practice</p>
                <p className="mt-1 font-display text-lg font-semibold text-[#111110]">
                  Think. Explore. Build. Evolve.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenCollaborate}
                className="inline-flex items-center gap-2 rounded-lg bg-[#111110] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenBioStudio}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D6D3CB] bg-white px-5 py-2.5 text-sm font-medium text-[#111110] transition-colors duration-150 hover:border-[#111110] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <FileText className="h-4 w-4 text-[#52524E]" aria-hidden="true" />
                <span>Open Bio &amp; README Studio</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
