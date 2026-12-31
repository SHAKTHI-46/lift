import { motion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Gauge,
  History,
  Layers,
  Scale,
  Wrench,
} from 'lucide-react';
import {
  DoorState,
  FLOOR_NAMES,
  LiftDirection,
  TripRecord,
  formatFloor,
} from '../types/lift';

interface HistoryAndMonitoringSectionProps {
  history: TripRecord[];
  currentFloor: number;
  targetFloor: number | null;
  direction: LiftDirection;
  doorState: DoorState;
  emergencyActive: boolean;
}

export function HistoryAndMonitoringSection({
  history,
  currentFloor,
  targetFloor,
  direction,
  doorState,
  emergencyActive,
}: HistoryAndMonitoringSectionProps) {
  const positionPercent = (currentFloor / 10) * 100;
  const elevationMeters = (currentFloor * 3.5).toFixed(1);
  const isMoving = direction !== 'idle';
  const operatingSpeed = emergencyActive ? '0.0' : isMoving ? '2.5' : '0.0';

  // Deterministic cabin load simulation based on trip count & floor
  const loadKg = 240 + ((history.length * 45 + currentFloor * 25) % 420);
  const maxLoadKg = 1000;
  const loadPercent = Math.round((loadKg / maxLoadKg) * 100);

  const liftStatus = emergencyActive
    ? 'Emergency Hold'
    : isMoving
      ? 'In Transit'
      : doorState === 'open'
        ? 'Doors Open'
        : 'Operational';

  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
      {/* Trip History */}
      <div id="history" className="glass-panel rounded-3xl p-6 lg:col-span-6">
        <div className="flex items-center justify-between border-b border-violet-500/20 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300">
              <History className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-white">Trip History</h2>
              <p className="text-xs text-slate-300">Real-time log of recent lift journeys</p>
            </div>
          </div>
          <span className="font-mono-tech rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-200">
            {history.length} Trips
          </span>
        </div>

        <ul className="mt-4 space-y-2.5">
          {history.slice(0, 6).map((trip) => (
            <li
              key={trip.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-400/15 bg-[#090a1d]/80 px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                    trip.direction === 'up'
                      ? 'bg-cyan-500/20 text-cyan-300'
                      : 'bg-fuchsia-500/20 text-fuchsia-300'
                  }`}
                >
                  {trip.direction === 'up' ? (
                    <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    Floor {formatFloor(trip.fromFloor)} → Floor {formatFloor(trip.toFloor)}
                  </p>
                  <p className="text-xs text-slate-300">
                    {trip.timestamp} · {trip.mode}
                  </p>
                </div>
              </div>

              <span className="font-mono-tech rounded-lg bg-violet-500/15 px-2.5 py-1 text-xs font-semibold text-violet-200">
                {trip.durationSec}s
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Smart Lift Monitoring Dashboard */}
      <div
        id="monitoring"
        className="glass-panel glass-panel-glow rounded-3xl p-6 lg:col-span-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-violet-500/20 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/30 to-cyan-500/30 text-cyan-300 ring-1 ring-cyan-400/40">
              <Activity className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Smart Lift Monitoring
              </h2>
              <p className="text-xs text-slate-300">
                Real-time cabin diagnostics & telemetry
              </p>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
              emergencyActive
                ? 'border-rose-400/60 bg-rose-500/20 text-rose-200'
                : isMoving
                  ? 'border-cyan-400/50 bg-cyan-500/20 text-cyan-200'
                  : 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                emergencyActive
                  ? 'animate-ping bg-rose-400'
                  : isMoving
                    ? 'animate-pulse bg-cyan-300'
                    : 'bg-emerald-400'
              }`}
            />
            {liftStatus}
          </span>
        </div>

        {/* Real-Time Lift Position Bar */}
        <div className="mt-5 rounded-2xl border border-violet-400/20 bg-[#08091a]/90 p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-300">Real-Time Lift Position</span>
            <span className="font-mono-tech font-bold text-cyan-300">
              {elevationMeters}m / 35.0m
              {targetFloor !== null ? ` → Target ${formatFloor(targetFloor)}` : ''}
            </span>
          </div>
          <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-800/90">
            <motion.div
              animate={{ width: `${Math.max(6, positionPercent)}%` }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-400 to-cyan-400 shadow-[0_0_12px_rgba(56,189,248,0.6)]"
            />
          </div>
        </div>

        {/* Core Telemetry Grid: Current Floor, Direction, Operating Speed, Load Capacity */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          {/* Current Floor */}
          <div className="rounded-2xl border border-violet-400/20 bg-[#08091a]/85 p-3.5">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
              <Layers className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
              <span>Current Floor</span>
            </div>
            <p className="font-mono-tech mt-1.5 text-2xl font-bold text-white">
              {formatFloor(currentFloor)}
            </p>
            <p className="truncate text-[11px] text-violet-300">
              {FLOOR_NAMES[currentFloor]}
            </p>
          </div>

          {/* Movement Direction */}
          <div className="rounded-2xl border border-violet-400/20 bg-[#08091a]/85 p-3.5">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
              {direction === 'down' ? (
                <ArrowDown className="h-3.5 w-3.5 text-fuchsia-300" aria-hidden="true" />
              ) : (
                <ArrowUp className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              )}
              <span>Movement Direction</span>
            </div>
            <p className="font-display mt-1.5 text-2xl font-bold capitalize text-white">
              {direction === 'idle' ? 'Standby' : direction}
            </p>
            <p className="text-[11px] text-slate-300">
              {doorState === 'open' ? 'Doors Open' : 'Doors Sealed'}
            </p>
          </div>

          {/* Operating Speed */}
          <div className="rounded-2xl border border-violet-400/20 bg-[#08091a]/85 p-3.5">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
              <Gauge className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              <span>Operating Speed</span>
            </div>
            <p className="font-mono-tech mt-1.5 text-2xl font-bold text-cyan-300">
              {operatingSpeed} <span className="text-sm font-medium text-slate-300">m/s</span>
            </p>
            <p className="text-[11px] text-slate-300">
              {isMoving ? 'Smooth Traction Drive' : 'Brake Engaged'}
            </p>
          </div>

          {/* Load Capacity */}
          <div className="rounded-2xl border border-violet-400/20 bg-[#08091a]/85 p-3.5">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
              <Scale className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
              <span>Load Capacity</span>
            </div>
            <p className="font-mono-tech mt-1.5 text-2xl font-bold text-white">
              {loadPercent}%
            </p>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <motion.div
                animate={{ width: `${loadPercent}%` }}
                transition={{ duration: 0.5 }}
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
              />
            </div>
            <p className="mt-1 text-[11px] text-slate-300">
              {loadKg} / {maxLoadKg} kg
            </p>
          </div>
        </div>

        {/* Maintenance Alerts */}
        <div
          className={`mt-4 rounded-2xl border p-4 ${
            emergencyActive
              ? 'border-rose-400/50 bg-rose-950/35'
              : 'border-emerald-400/25 bg-emerald-950/20'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Wrench
                className={`h-4 w-4 ${emergencyActive ? 'text-rose-300' : 'text-emerald-300'}`}
                aria-hidden="true"
              />
              <span className="text-xs font-semibold tracking-wide text-white uppercase">
                Maintenance Alerts
              </span>
            </div>
            {emergencyActive ? (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-200">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                SOS Inspection Required
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                All Systems Nominal
              </span>
            )}
          </div>
          <p className="mt-1.5 text-xs text-slate-300">
            {emergencyActive
              ? 'Emergency protocol triggered. Safety interlocks engaged until cleared.'
              : 'Cables, door optical sensors, and regenerative drive verified. Next routine check in 14 days.'}
          </p>
        </div>
      </div>
    </section>
  );
}
