import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  BellRing,
  Clock,
  Compass,
  Layers,
  MapPin,
} from 'lucide-react';
import {
  AccessibilitySettings,
  DoorState,
  FLOOR_NAMES,
  LiftDirection,
  formatFloor,
} from '../types/lift';

interface LiftControlDashboardProps {
  currentFloor: number;
  targetFloor: number | null;
  userFloor: number;
  direction: LiftDirection;
  doorState: DoorState;
  etaSeconds: number;
  queuedFloors: number[];
  accessibility: AccessibilitySettings;
  onSelectUserFloor: (floor: number) => void;
  onSelectFloor: (floor: number) => void;
  onRequestDirection: (dir: 'up' | 'down') => void;
  onCallLift: () => void;
}

const FLOORS = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0];

export function LiftControlDashboard({
  currentFloor,
  targetFloor,
  userFloor,
  direction,
  doorState,
  etaSeconds,
  queuedFloors,
  accessibility,
  onSelectUserFloor,
  onSelectFloor,
  onRequestDirection,
  onCallLift,
}: LiftControlDashboardProps) {
  const isLarge = accessibility.largeButtons;
  const isHighContrast = accessibility.highContrast;

  return (
    <div
      className={`glass-panel glass-panel-glow rounded-3xl p-5 sm:p-7 ${
        isHighContrast ? 'border-2 border-white/60 bg-[#070816]' : ''
      }`}
    >
      {/* Dashboard Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-violet-500/20 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-cyan-300 uppercase">
            <Layers className="h-4 w-4" aria-hidden="true" />
            <span>Interactive Control Deck</span>
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
            Operate Lift
          </h2>
        </div>

        {/* User's Current Floor Selector */}
        <div className="flex items-center gap-2.5 rounded-2xl border border-violet-400/25 bg-[#090a1e]/90 px-3.5 py-2">
          <MapPin className="h-4 w-4 text-violet-300" aria-hidden="true" />
          <label htmlFor="user-floor-select" className="text-xs font-medium text-slate-300">
            You are on:
          </label>
          <select
            id="user-floor-select"
            value={userFloor}
            onChange={(e) => onSelectUserFloor(Number(e.target.value))}
            className="font-mono-tech rounded-lg border border-violet-400/30 bg-violet-950/80 px-2.5 py-1 text-sm font-bold text-white"
          >
            {FLOORS.slice()
              .reverse()
              .map((f) => (
                <option key={f} value={f}>
                  Floor {formatFloor(f)}
                </option>
              ))}
          </select>
        </div>
      </div>

      {/* Live Telemetry Readouts: Current Floor, Direction, Estimated Arrival Time */}
      <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
        {/* Current Floor */}
        <div className="rounded-2xl border border-violet-400/25 bg-[#08091a]/85 p-4">
          <p className="text-xs font-medium text-slate-300">Current Floor</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono-tech text-3xl font-bold text-white">
              {formatFloor(currentFloor)}
            </span>
            <span className="truncate text-xs text-violet-300">
              {FLOOR_NAMES[currentFloor]}
            </span>
          </div>
        </div>

        {/* Lift Direction */}
        <div className="rounded-2xl border border-violet-400/25 bg-[#08091a]/85 p-4">
          <p className="text-xs font-medium text-slate-300">Lift Direction</p>
          <div className="mt-2 flex items-center gap-2">
            <Compass className="h-5 w-5 text-cyan-300" aria-hidden="true" />
            <span className="font-display text-2xl font-bold capitalize text-white">
              {direction === 'idle'
                ? doorState === 'open'
                  ? 'Doors Open'
                  : 'Idle'
                : direction === 'up'
                  ? 'Going Up'
                  : 'Going Down'}
            </span>
          </div>
        </div>

        {/* Estimated Arrival Time */}
        <div className="rounded-2xl border border-violet-400/25 bg-[#08091a]/85 p-4">
          <p className="text-xs font-medium text-slate-300">Estimated Arrival</p>
          <div className="mt-2 flex items-center gap-2">
            <Clock className="h-5 w-5 text-emerald-300" aria-hidden="true" />
            <span className="font-mono-tech text-2xl font-bold text-emerald-300">
              {etaSeconds > 0 ? `${etaSeconds}s` : 'Arrived'}
            </span>
          </div>
        </div>
      </div>

      {/* Floor Selector Grid (G to 10) */}
      <div className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-200">
            Select Destination Floor (G – 10)
          </p>
          {targetFloor !== null && (
            <span className="font-mono-tech rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3 py-0.5 text-xs font-semibold text-cyan-200">
              Target: {formatFloor(targetFloor)}
            </span>
          )}
        </div>

        <div
          className={`grid gap-3 ${
            isLarge ? 'grid-cols-3 sm:grid-cols-4' : 'grid-cols-4 sm:grid-cols-6'
          }`}
        >
          {FLOORS.slice()
            .reverse()
            .map((floor) => {
              const isCurrent = currentFloor === floor;
              const isQueued = queuedFloors.includes(floor) || targetFloor === floor;

              return (
                <motion.button
                  key={floor}
                  type="button"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onSelectFloor(floor)}
                  aria-label={`Select Floor ${floor === 0 ? 'Ground' : floor}`}
                  aria-pressed={isQueued}
                  className={`group relative flex flex-col items-center justify-center rounded-2xl border font-display font-bold transition-all ${
                    isLarge ? 'min-h-20 px-4 py-4 text-2xl' : 'min-h-14 px-3 py-3 text-lg'
                  } ${
                    isCurrent
                      ? 'border-emerald-400/70 bg-emerald-500/20 text-emerald-100 shadow-[0_0_24px_rgba(16,185,129,0.35)]'
                      : isQueued
                        ? 'border-cyan-400 bg-violet-600/40 text-white shadow-[0_0_25px_rgba(56,189,248,0.45)]'
                        : 'border-violet-400/25 bg-[#0c0d24]/90 text-slate-100 hover:border-violet-400 hover:bg-violet-600/25 hover:shadow-[0_0_22px_rgba(139,92,246,0.45)]'
                  }`}
                >
                  <span className="font-mono-tech">{formatFloor(floor)}</span>
                  <span className="mt-0.5 text-[10px] font-medium tracking-wide text-slate-300">
                    {floor === 0 ? 'Lobby' : floor === 10 ? 'Sky' : `Flr ${floor}`}
                  </span>
                  {isQueued && !isCurrent && (
                    <span
                      aria-hidden="true"
                      className="absolute right-2 top-2 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_8px_#67e8f9]"
                    />
                  )}
                </motion.button>
              );
            })}
        </div>
      </div>

      {/* Up / Down Direction & Call Lift Controls */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-12">
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onRequestDirection('up')}
          className={`inline-flex items-center justify-center gap-2 rounded-2xl border border-cyan-400/35 bg-cyan-500/15 font-semibold text-cyan-100 transition hover:bg-cyan-500/25 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] sm:col-span-3 ${
            isLarge ? 'min-h-16 text-lg' : 'min-h-13 text-base'
          }`}
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
          <span>Up</span>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onRequestDirection('down')}
          className={`inline-flex items-center justify-center gap-2 rounded-2xl border border-fuchsia-400/35 bg-fuchsia-500/15 font-semibold text-fuchsia-100 transition hover:bg-fuchsia-500/25 hover:shadow-[0_0_20px_rgba(232,121,249,0.3)] sm:col-span-3 ${
            isLarge ? 'min-h-16 text-lg' : 'min-h-13 text-base'
          }`}
        >
          <ArrowDown className="h-5 w-5" aria-hidden="true" />
          <span>Down</span>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={onCallLift}
          className={`inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 font-bold text-white shadow-lg shadow-violet-600/35 ring-1 ring-white/25 transition hover:shadow-violet-500/55 sm:col-span-6 ${
            isLarge ? 'min-h-16 text-lg' : 'min-h-13 text-base'
          }`}
        >
          <BellRing className="h-5 w-5" aria-hidden="true" />
          <span>Call Lift to Floor {formatFloor(userFloor)}</span>
        </motion.button>
      </div>
    </div>
  );
}
