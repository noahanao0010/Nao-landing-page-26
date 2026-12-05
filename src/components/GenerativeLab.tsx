import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { computeGenerativeField, type GenerativeMode } from '../utils/portfolioLogic';

const MODES: Array<{ id: GenerativeMode; label: string; description: string }> = [
  {
    id: 'contours',
    label: 'Topographic Contours',
    description: 'Harmonic elevation lines reacting to pointer proximity and wave frequency.',
  },
  {
    id: 'lattice',
    label: 'Harmonic Lattice',
    description: 'Deformed spatial grid exploring structural tension and phase displacement.',
  },
  {
    id: 'swarm',
    label: 'Orbital Swarm',
    description: 'Concentric trajectories balancing deterministic orbits with subtle harmonic drift.',
  },
];

interface GenerativeLabProps {
  suspended?: boolean;
}

export function GenerativeLab({ suspended = false }: GenerativeLabProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const phaseRef = useRef<number>(0.4);

  const [mode, setMode] = useState<GenerativeMode>('contours');
  const [density, setDensity] = useState<number>(18);
  const [frequency, setFrequency] = useState<number>(1.6);
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return true;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId = 0;

    const renderFrame = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(320, Math.round(rect.width));
      const height = Math.max(240, Math.round(rect.height));

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Clean dark architectural drafting board background
      ctx.fillStyle = '#111110';
      ctx.fillRect(0, 0, width, height);

      // Subtle calibration grid lines
      ctx.strokeStyle = 'rgba(247, 246, 242, 0.05)';
      ctx.lineWidth = 1;
      const gridStep = 48;
      for (let gx = gridStep; gx < width; gx += gridStep) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = gridStep; gy < height; gy += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      const curves = computeGenerativeField(
        mode,
        density,
        frequency,
        phaseRef.current,
        width,
        height,
        pointerRef.current
      );

      curves.forEach((curve) => {
        if (curve.points.length < 2) return;
        ctx.beginPath();
        ctx.moveTo(curve.points[0].x, curve.points[0].y);
        for (let i = 1; i < curve.points.length; i++) {
          ctx.lineTo(curve.points[i].x, curve.points[i].y);
        }
        ctx.strokeStyle = curve.accent
          ? 'rgba(59, 130, 246, 0.92)'
          : 'rgba(247, 246, 242, 0.34)';
        ctx.lineWidth = curve.accent ? 1.6 : 1;
        ctx.stroke();
      });

      ctx.restore();
    };

    renderFrame();

    if (!isPlaying || !isVisible || suspended) {
      return;
    }

    const tick = () => {
      phaseRef.current += 0.018;
      renderFrame();
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [mode, density, frequency, isPlaying, isVisible, suspended]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    pointerRef.current = { x: nx, y: ny };
    if (!isPlaying) {
      phaseRef.current += 0.001;
      setDensity((d) => d);
    }
  };

  const handleReset = () => {
    setMode('contours');
    setDensity(18);
    setFrequency(1.6);
    pointerRef.current = { x: 0, y: 0 };
    phaseRef.current = 0.4;
  };

  const activeModeMeta = MODES.find((m) => m.id === mode) ?? MODES[0];

  return (
    <section id="lab" className="border-b border-[#E4E2DC] bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-[#1D4ED8]">Interactive Visualisation Lab</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111110]">
              Creative Coding &amp; Field Geometry
            </h2>
            <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-[#52524E]">
              A live procedural sketch built to explore how mathematical rules, spatial density, and
              pointer feedback shape visual perception.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Generative geometry mode"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#F1EFE9] p-1 self-start"
          >
            {MODES.map((item) => {
              const active = item.id === mode;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setMode(item.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                    active
                      ? 'bg-white text-[#111110] shadow-xs'
                      : 'text-[#52524E] hover:text-[#111110]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Canvas Surface */}
          <div className="overflow-hidden rounded-2xl border border-[#E4E2DC] bg-[#111110] lg:col-span-8">
            <canvas
              ref={canvasRef}
              data-testid="generative-canvas"
              data-mode={mode}
              onPointerMove={handlePointerMove}
              onPointerLeave={() => {
                pointerRef.current = { x: 0, y: 0 };
              }}
              aria-label={`Interactive ${activeModeMeta.label} visualisation canvas`}
              className="block h-72 w-full cursor-crosshair sm:h-88"
            />
          </div>

          {/* Parameter Controls */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E4E2DC] bg-[#FAF9F6] p-6 lg:col-span-4">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#111110]">
                  {activeModeMeta.label}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#52524E]">
                  {activeModeMeta.description}
                </p>
              </div>

              <div className="space-y-4 border-t border-[#E4E2DC] pt-5">
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor="lab-density" className="font-medium text-[#111110]">
                      Line Density
                    </label>
                    <span className="font-mono text-xs text-[#52524E] tabular-nums">
                      {density}
                    </span>
                  </div>
                  <input
                    id="lab-density"
                    type="range"
                    min={8}
                    max={28}
                    step={1}
                    value={density}
                    onChange={(e) => setDensity(Number(e.target.value))}
                    className="mt-2 h-1.5 w-full cursor-pointer accent-[#1D4ED8]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor="lab-frequency" className="font-medium text-[#111110]">
                      Harmonic Frequency
                    </label>
                    <span className="font-mono text-xs text-[#52524E] tabular-nums">
                      {frequency.toFixed(1)}
                    </span>
                  </div>
                  <input
                    id="lab-frequency"
                    type="range"
                    min={0.8}
                    max={3.2}
                    step={0.1}
                    value={frequency}
                    onChange={(e) => setFrequency(Number(e.target.value))}
                    className="mt-2 h-1.5 w-full cursor-pointer accent-[#1D4ED8]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3 border-t border-[#E4E2DC] pt-5">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#111110] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    <span>Pause Motion</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" aria-hidden="true" />
                    <span>Resume Motion</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset lab parameters"
                className="inline-flex items-center justify-center rounded-lg border border-[#D6D3CB] bg-white p-2 text-[#111110] transition-colors duration-150 hover:border-[#111110] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
