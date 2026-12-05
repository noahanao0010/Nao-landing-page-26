interface FooterProps {
  onOpenBioStudio: () => void;
}

export function Footer({ onOpenBioStudio }: FooterProps) {
  return (
    <footer className="bg-[#F7F6F2]">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="font-display text-base font-bold text-[#111110]">NAO</p>
          <p className="mt-1 text-xs text-[#52524E]">
            Creative Technologist <span aria-hidden="true">·</span> Digital Artist{' '}
            <span aria-hidden="true">·</span> Technology Explorer
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-[#52524E]">
          <a href="#explorations" className="hover:text-[#111110]">
            Explorations
          </a>
          <a href="#lab" className="hover:text-[#111110]">
            Visualisation Lab
          </a>
          <a href="#interests" className="hover:text-[#111110]">
            Interests
          </a>
          <button
            type="button"
            onClick={onOpenBioStudio}
            className="text-left font-medium text-[#111110] hover:text-[#1D4ED8]"
          >
            Bio Studio
          </button>
        </div>
      </div>
    </footer>
  );
}
