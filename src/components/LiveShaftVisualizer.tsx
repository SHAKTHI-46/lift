import { motion } from 'framer-motion';
import { ArrowDown, ArrowUp, Activity, Accessibility } from 'lucide-react';
import {
  AccessibilitySettings,
  DoorState,
  LiftDirection,
  formatFloor,
} from '../types/lift';

interface LiveShaftVisualizerProps {
  currentFloor: number;
  targetFloor: number | null;
  userFloor: number;
  direction: LiftDirection;
  doorState: DoorState;
  accessibility: AccessibilitySettings;
  onSelectFloor: (floor: number) => void;
}

const FLOORS_DESC = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0];

export function LiveShaftVisualizer({
  currentFloor,
  targetFloor,
  userFloor,
  direction,
  doorState,
  accessibility,
  onSelectFloor,
}: LiveShaftVisualizerProps) {
  // Calculate vertical percentage from top (10 = 0%, 0 = 100%)
  const topPercent = ((10 - currentFloor) / 10) * 100;

  return (
    <div
      id="live-status"
      className="glass-panel glass-panel-glow flex h-full flex-col rounded-3xl p-5 sm:p-7"
    >
      <div className="flex items-center justify-between border-b border-violet-500/20 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-300 uppercase">
            <Activity className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            <span>Live Telemetry</span>
          </div>
          <h3 className="mt-1 font-display text-2xl font-bold text-white">
            Vertical Shaft View
          </h3>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          Live Sync
        </span>
      </div>

      {/* Shaft Container */}
      <div className="relative mt-6 flex flex-1 gap-4">
        {/* Floor Level Markers (10 down to G) */}
        <div className="flex flex-1 flex-col justify-between py-3">
          {FLOORS_DESC.map((floor) => {
            const isCurrent = currentFloor === floor;
            const isTarget = targetFloor === floor;
            const isUserHere = userFloor === floor;

            return (
              <button
                key={floor}
                type="button"
                onClick={() => onSelectFloor(floor)}
                className={`group flex items-center justify-between rounded-xl px-3 py-1.5 text-left transition ${
                  isCurrent
                    ? 'bg-violet-600/30 text-white ring-1 ring-violet-400/50'
                    : 'text-slate-300 hover:bg-violet-500/15 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`font-mono-tech inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ${
                      isCurrent
                        ? 'bg-cyan-400 text-slate-950'
                        : isTarget
                          ? 'bg-violet-500 text-white'
                          : 'bg-slate-800/90 text-slate-300'
                    }`}
                  >
                    {formatFloor(floor)}
                  </span>
                  <span className="text-xs font-medium">
                    {floor === 0 ? 'Ground' : `Floor ${floor}`}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {isUserHere && (
                    <span className="rounded bg-amber-400/20 px-1.5 py-0.5 text-[10px] font-semibold text-amber-200">
                      You
                    </span>
                  )}
                  {isTarget && !isCurrent && (
                    <span className="rounded bg-cyan-400/20 px-1.5 py-0.5 text-[10px] font-semibold text-cyan-200">
                      Next
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Vertical Animated Shaft Track */}
        <div className="relative w-28 shrink-0 rounded-2xl border border-violet-400/30 bg-[#050612]/90 p-2 shadow-inner sm:w-32">
          {/* Guide Rails */}
          <div
            aria-hidden="true"
            className="absolute inset-y-4 left-4 w-0.5 bg-gradient-to-b from-cyan-400/40 via-violet-500/40 to-indigo-500/40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-4 right-4 w-0.5 bg-gradient-to-b from-cyan-400/40 via-violet-500/40 to-indigo-500/40"
          />

          {/* Animated Elevator Car */}
          <div className="relative h-full w-full py-5">
            <motion.div
              animate={{ top: `${topPercent}%` }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              style={{ transform: 'translateY(-50%)' }}
              className="absolute inset-x-1 z-10"
            >
              <div className="relative overflow-hidden rounded-xl border border-cyan-300/60 bg-gradient-to-b from-violet-600/80 via-indigo-700/85 to-[#16133a] p-2.5 shadow-[0_0_25px_rgba(139,92,246,0.65)]">
                {/* Cabin Roof LED */}
                <div className="mx-auto mb-1.5 h-1 w-10 rounded-full bg-cyan-300 shadow-[0_0_10px_#67e8f9]" />

                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-base font-bold text-white">
                    {formatFloor(currentFloor)}
                  </span>
                  {direction === 'up' && (
                    <ArrowUp className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  )}
                  {direction === 'down' && (
                    <ArrowDown className="h-4 w-4 text-fuchsia-300" aria-hidden="true" />
                  )}
                  {direction === 'idle' && accessibility.wheelchairMode && (
                    <Accessibility className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                  )}
                </div>

                {/* Mini Door Slit Indicator */}
                <div className="mt-1.5 flex h-2 overflow-hidden rounded bg-slate-950/80">
                  <motion.div
                    animate={{ width: doorState === 'open' ? '15%' : '50%' }}
                    className="h-full bg-violet-300/70"
                  />
                  <div className="flex-1 bg-cyan-400/30" />
                  <motion.div
                    animate={{ width: doorState === 'open' ? '15%' : '50%' }}
                    className="h-full bg-violet-300/70"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
