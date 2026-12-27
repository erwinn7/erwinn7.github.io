import { AnimatePresence, motion } from 'motion/react';
import { useAnimationEngine } from './AnimationContext';

interface IntroOverlayProps {
  scanningLabel: string;
}

export function IntroOverlay({ scanningLabel }: IntroOverlayProps) {
  const { phase, reducedMotion } = useAnimationEngine();

  if (reducedMotion) return null;

  const showBackdrop = phase === 'intro-burst';

  return (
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
  );
}
