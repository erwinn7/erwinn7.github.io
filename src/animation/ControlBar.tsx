import { AnimatePresence, motion } from 'motion/react';
import { Compass, RotateCcw, Square, X } from 'lucide-react';
import { useAnimationEngine } from './AnimationContext';

export interface ControlBarLabels {
  layersUnit: string;
  scanning: string;
  tour: string;
  stopTour: string;
  replay: string;
  close: string;
  speedLabel: string;
}

const AGENT_DOTS = ['#38BDF8', '#A78BFA', '#34D399', '#FBBF24', '#F472B6'];

export function ControlBar({ labels }: { labels: ControlBarLabels }) {
  const {
    phase,
    reducedMotion,
    speed,
    touring,
    barVisible,
    builtCount,
    totalCount,
    toggleSpeed,
    toggleTour,
    replayAnimation,
    closeBar,
  } = useAnimationEngine();

  if (reducedMotion || !barVisible) return null;

  const pct = totalCount > 0 ? Math.min(100, Math.round((builtCount / totalCount) * 100)) : 0;

  return (
    <AnimatePresence>
      <motion.aside
        key="control-bar"
        aria-label="Contrôles de construction"
        data-control-bar="true"
        data-testid="animation-control-bar"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 18 }}
        transition={{ duration: 0.25 }}
        className="fixed bottom-3 left-1/2 z-50 max-w-[calc(100vw-1rem)] -translate-x-1/2 rounded-full border border-white/12 bg-[#0D0D14]/94 px-2.5 py-1.5 shadow-[0_10px_36px_rgba(0,0,0,0.75)] backdrop-blur-md sm:px-3.5"
      >
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Colored cursor dots */}
          <div className="hidden items-center -space-x-1 sm:flex" aria-hidden="true">
            {AGENT_DOTS.map((color) => (
              <span
                key={color}
                className="h-2.5 w-2.5 rounded-full border border-[#0D0D14]"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>

          {/* Layer counter + progress track */}
          <div className="flex shrink-0 items-center gap-2">
            <span
              data-testid="layer-counter"
              className="whitespace-nowrap font-mono text-[10px] font-medium text-[#E4E4EE] sm:text-[11px]"
            >
              {phase === 'intro-burst' && builtCount === 0
                ? labels.scanning
                : `${builtCount} / ${totalCount} ${labels.layersUnit}`}
            </span>
            <div
              aria-hidden="true"
              className="hidden h-1 w-14 overflow-hidden rounded-full bg-white/10 sm:block"
            >
              <div
                className="h-full rounded-full bg-[#0D99FF] transition-[width] duration-200"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          <span className="hidden h-3.5 w-px bg-white/12 sm:block" aria-hidden="true" />

          {/* Guided tour button */}
          <button
            type="button"
            data-testid="tour-toggle-btn"
            onClick={toggleTour}
            aria-pressed={touring}
            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 font-mono text-[10px] font-semibold transition-colors sm:gap-1.5 sm:px-2.5 sm:text-[11px] ${
              touring
                ? 'bg-[#0D99FF] text-white'
                : 'bg-white/[0.07] text-[#E4E4F0] hover:bg-[#6D42E5] hover:text-white'
            }`}
          >
            {touring ? (
              <>
                <Square className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                <span>{labels.stopTour}</span>
              </>
            ) : (
              <>
                <Compass className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">{labels.tour}</span>
              </>
            )}
          </button>

          {/* Speed toggle 1x / 2x */}
          <button
            type="button"
            data-testid="speed-toggle-btn"
            onClick={toggleSpeed}
            aria-label={`${labels.speedLabel}: ${speed}x`}
            className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[11px] font-medium text-[#D0D0DE] transition-colors hover:border-[#9D7BFF] hover:text-white"
          >
            {speed}x
          </button>

          {/* Replay button when done/skipped */}
          {(phase === 'done' || phase === 'skipped') && (
            <button
              type="button"
              data-testid="replay-btn"
              onClick={replayAnimation}
              aria-label={labels.replay}
              title={labels.replay}
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#C8C8D6] transition-colors hover:border-[#9D7BFF] hover:text-white"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
            </button>
          )}

          {/* Close button */}
          <button
            type="button"
            data-testid="close-bar-btn"
            onClick={closeBar}
            aria-label={labels.close}
            title={labels.close}
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#A1A1AE] transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}
