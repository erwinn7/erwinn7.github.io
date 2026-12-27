import { AnimatePresence, motion } from 'motion/react';
import { FastForward } from 'lucide-react';
import { useAnimationEngine } from './AnimationContext';

interface IntroOverlayProps {
  skipLabel: string;
  scanningLabel: string;
}

export function IntroOverlay({ skipLabel, scanningLabel }: IntroOverlayProps) {
  const { phase, reducedMotion, skipAnimation } = useAnimationEngine();

  if (reducedMotion) return null;

  const showBackdrop = phase === 'intro-burst';
  const showSkipPill = phase === 'intro-burst' || phase === 'intro-build' || phase === 'active';

  return (
    <>
      <AnimatePresence>
        {showBackdrop && (
          <motion.div
            key="intro-backdrop"
            data-testid="intro-overlay"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="pointer-events-none fixed inset-0 z-30 flex flex-col items-center justify-center bg-[#06060A]"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 52% 44% at 50% 50%, rgba(109, 66, 229, 0.24), transparent 72%)',
            }}
          >
            <motion.div
              initial={{ scale: 0.82, opacity: 0 }}
              animate={{ scale: [0.82, 1.04, 1], opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="flex flex-col items-center gap-3"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/15 bg-[#12121C] font-mono text-lg font-bold tracking-wider text-white shadow-[0_0_40px_rgba(109,66,229,0.4)]">
                MA
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B8A8FF]">
                {scanningLabel}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip button visible from the very first millisecond (t = 0) */}
      <AnimatePresence>
        {showSkipPill && (
          <motion.button
            key="skip-btn"
            type="button"
            data-testid="skip-animation-btn"
            onClick={skipAnimation}
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-16 right-4 z-50 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#101018]/92 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#E8E8F2] shadow-lg backdrop-blur-md transition-colors hover:border-[#9D7BFF] hover:text-white lg:bottom-3.5 lg:right-6"
          >
            <FastForward className="h-3.5 w-3.5 text-[#9D7BFF]" aria-hidden="true" />
            <span>{skipLabel}</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
