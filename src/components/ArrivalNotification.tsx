import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Sparkles, X } from 'lucide-react';
import { FLOOR_NAMES, formatFloor } from '../types/lift';

interface ArrivalNotificationProps {
  arrivedFloor: number | null;
  onDismiss: () => void;
}

export function ArrivalNotification({ arrivedFloor, onDismiss }: ArrivalNotificationProps) {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed bottom-6 right-6 z-50 flex max-w-sm flex-col items-end"
    >
      <AnimatePresence>
        {arrivedFloor !== null && (
          <motion.div
            key={arrivedFloor}
            initial={{ opacity: 0, y: 36, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            className="pointer-events-auto flex items-center gap-3.5 rounded-2xl border border-emerald-400/50 bg-[#0b1324]/95 px-4 py-3.5 shadow-[0_0_35px_rgba(16,185,129,0.4)] backdrop-blur-xl"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lift Arrived</span>
              </div>
              <p className="font-display text-base font-bold text-white">
                Floor {formatFloor(arrivedFloor)} · {FLOOR_NAMES[arrivedFloor]}
              </p>
              <p className="text-xs text-slate-300">Doors are opening now.</p>
            </div>

            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss arrival notification"
              className="rounded-lg p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
