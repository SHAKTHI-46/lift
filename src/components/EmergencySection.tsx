import { motion } from 'framer-motion';
import { PhoneCall, ShieldAlert, Radio, CheckCircle } from 'lucide-react';
import { formatFloor } from '../types/lift';

interface EmergencySectionProps {
  currentFloor: number;
  emergencyActive: boolean;
  onTriggerSOS: () => void;
  onCancelSOS: () => void;
}

export function EmergencySection({
  currentFloor,
  emergencyActive,
  onTriggerSOS,
  onCancelSOS,
}: EmergencySectionProps) {
  return (
    <section id="emergency" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div
        className={`relative overflow-hidden rounded-3xl border p-6 sm:p-8 transition-colors ${
          emergencyActive
            ? 'border-rose-500 bg-gradient-to-br from-rose-950/90 via-[#1f0915] to-[#0a0614] shadow-[0_0_50px_rgba(244,63,94,0.45)]'
            : 'border-rose-500/35 bg-gradient-to-br from-[#1b0b22]/90 via-[#100a24]/90 to-[#08091a]/95'
        }`}
      >
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-rose-400/40 bg-rose-500/15 px-3.5 py-1 text-xs font-semibold text-rose-200">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              <span>24/7 Emergency Assistance</span>
            </div>

            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              {emergencyActive
                ? 'SOS Alert Active — Help Is Connecting'
                : 'Need Immediate Help?'}
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
              {emergencyActive
                ? `Control center has received your location at Floor ${formatFloor(currentFloor)}. Two-way voice intercom and backup cabin lighting are now active.`
                : 'Press the SOS button at any time to alert building security, activate backup lighting, and open a direct voice line with our 24/7 safety team.'}
            </p>

            <div className="mt-5 flex flex-wrap gap-3 text-xs font-medium">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-slate-200">
                <Radio className={`h-4 w-4 ${emergencyActive ? 'animate-pulse text-rose-400' : 'text-emerald-400'}`} aria-hidden="true" />
                Intercom: {emergencyActive ? 'Connected' : 'Standby Ready'}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-slate-200">
                <PhoneCall className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                Cabin 01 · Floor {formatFloor(currentFloor)}
              </span>
            </div>
          </div>

          {/* Large Accessible SOS Button */}
          <div className="flex flex-col items-center gap-3 self-stretch sm:self-auto">
            {!emergencyActive ? (
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={onTriggerSOS}
                aria-label="Trigger SOS Emergency Assistance"
                className="group relative flex h-32 w-32 flex-col items-center justify-center rounded-full border-4 border-rose-300/60 bg-gradient-to-br from-rose-500 via-red-600 to-rose-800 text-white shadow-[0_0_45px_rgba(244,63,94,0.6)] transition hover:shadow-[0_0_65px_rgba(244,63,94,0.85)] sm:h-36 sm:w-36"
              >
                <span className="absolute inset-0 animate-ping rounded-full bg-rose-500/25" />
                <ShieldAlert className="relative h-9 w-9" aria-hidden="true" />
                <span className="relative mt-1 font-display text-2xl font-extrabold tracking-wider">
                  SOS
                </span>
              </motion.button>
            ) : (
              <button
                type="button"
                onClick={onCancelSOS}
                className="inline-flex min-h-14 items-center gap-2.5 rounded-2xl border border-emerald-400/50 bg-emerald-500/20 px-6 py-3.5 text-base font-bold text-emerald-100 transition hover:bg-emerald-500/30"
              >
                <CheckCircle className="h-5 w-5" aria-hidden="true" />
                <span>Cancel / Reset SOS</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
