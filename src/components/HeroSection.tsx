import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  Accessibility,
  DoorClosed,
  DoorOpen,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { AccessibilitySettings, DoorState, LiftDirection, formatFloor, FLOOR_NAMES } from '../types/lift';

interface HeroSectionProps {
  currentFloor: number;
  direction: LiftDirection;
  doorState: DoorState;
  accessibility: AccessibilitySettings;
  onToggleDoors: () => void;
  onQuickDemoRide: () => void;
}

export function HeroSection({
  currentFloor,
  direction,
  doorState,
  accessibility,
  onToggleDoors,
  onQuickDemoRide,
}: HeroSectionProps) {
  const doorsOpen = doorState === 'open' || doorState === 'opening';

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Hero Copy & Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-violet-200 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            <span>Next-Gen Accessible Smart Elevator System</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Move Smarter.{' '}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
              Move Seamlessly.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Effortless vertical mobility designed for everyone — from children and seniors to
            wheelchair users. Control floors with one tap, track live cabin motion, or use
            voice-guided assistance in real time.
          </p>

          {/* Primary CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#operate"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-violet-600/35 ring-1 ring-white/20 transition hover:scale-[1.02] hover:shadow-violet-500/50"
            >
              <span>Operate Lift</span>
              <ArrowUp className="h-4 w-4 rotate-45" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onQuickDemoRide}
              className="inline-flex min-h-12 items-center gap-2.5 rounded-2xl border border-violet-400/35 bg-violet-950/50 px-5 py-3.5 text-base font-semibold text-violet-100 backdrop-blur-md transition hover:border-cyan-400/60 hover:bg-violet-900/50"
            >
              <Sparkles className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <span>Take a Demo Ride</span>
            </button>

            <a
              href="#accessibility"
              className="inline-flex min-h-12 items-center gap-2 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3.5 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/20"
            >
              <Accessibility className="h-4 w-4" aria-hidden="true" />
              <span>Accessibility</span>
            </a>
          </div>

          {/* Quick Trust & Feature Badges */}
          <div className="mt-10 grid grid-cols-3 gap-3 sm:max-w-lg">
            <div className="glass-panel rounded-2xl p-3.5">
              <p className="font-mono-tech text-xl font-bold text-white">G – 10</p>
              <p className="mt-0.5 text-xs text-slate-300">11 Smart Floors</p>
            </div>
            <div className="glass-panel rounded-2xl p-3.5">
              <p className="font-mono-tech text-xl font-bold text-cyan-300">1.2s</p>
              <p className="mt-0.5 text-xs text-slate-300">Per Floor Glide</p>
            </div>
            <div className="glass-panel rounded-2xl p-3.5">
              <p className="font-mono-tech text-xl font-bold text-emerald-300">24/7</p>
              <p className="mt-0.5 text-xs text-slate-300">SOS & Voice Aid</p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Realistic 3D Elevator Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-6"
        >
          <div className="relative mx-auto max-w-md perspective-1000">
            {/* Ambient Backlight Glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-violet-600/30 via-fuchsia-500/20 to-cyan-500/25 blur-3xl"
            />

            {/* 3D Elevator Outer Architectural Frame */}
            <div className="relative rounded-[2rem] border border-violet-300/25 bg-gradient-to-b from-[#17153b] via-[#0e0d26] to-[#080818] p-5 shadow-2xl ring-1 ring-white/10">
              {/* Top Digital Transom Display */}
              <div className="mb-4 flex items-center justify-between rounded-2xl border border-violet-400/30 bg-[#050611]/90 px-4 py-3 shadow-inner">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/30 to-indigo-600/40 ring-1 ring-violet-400/40">
                    <span className="font-mono-tech text-xl font-bold text-white">
                      {formatFloor(currentFloor)}
                    </span>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold tracking-wider text-violet-300 uppercase">
                      Cabin 01 · {FLOOR_NAMES[currentFloor]}
                    </p>
                    <p className="text-xs text-slate-300">
                      {doorsOpen ? 'Doors Open — Step In Safely' : direction === 'idle' ? 'Doors Closed · Standby' : `Moving ${direction === 'up' ? 'Upward' : 'Downward'}`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 rounded-xl border border-violet-400/25 bg-violet-950/60 px-2.5 py-1.5">
                  {direction === 'up' && (
                    <ArrowUp className="h-4 w-4 animate-bounce text-cyan-300" aria-hidden="true" />
                  )}
                  {direction === 'down' && (
                    <ArrowDown className="h-4 w-4 animate-bounce text-fuchsia-300" aria-hidden="true" />
                  )}
                  {direction === 'idle' && (
                    <span className={`h-2.5 w-2.5 rounded-full ${doorsOpen ? 'bg-emerald-400' : 'bg-violet-400'}`} />
                  )}
                  <span className="font-mono-tech text-xs font-semibold text-slate-200 uppercase">
                    {direction === 'idle' ? (doorsOpen ? 'OPEN' : 'IDLE') : direction}
                  </span>
                </div>
              </div>

              {/* Elevator Portal & 3D Cabin Interior */}
              <div className="relative h-[340px] overflow-hidden rounded-2xl border-2 border-slate-700/70 bg-[#050510] shadow-[inset_0_0_40px_rgba(0,0,0,0.95)] sm:h-[370px]">
                {/* Glowing Side Guide Strips */}
                <div aria-hidden="true" className="absolute inset-y-0 left-0 z-10 w-1.5 bg-gradient-to-b from-cyan-400/70 via-violet-500/70 to-indigo-600/70" />
                <div aria-hidden="true" className="absolute inset-y-0 right-0 z-10 w-1.5 bg-gradient-to-b from-cyan-400/70 via-violet-500/70 to-indigo-600/70" />

                {/* 3D Cabin Interior (Visible when doors open) */}
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-b from-[#1e1b4b] via-[#131130] to-[#0a091c]">
                  {/* 3D Perspective Ceiling Skylight */}
                  <div
                    aria-hidden="true"
                    className="mx-auto mt-3 h-10 w-4/5 rounded-lg border border-cyan-300/30 bg-gradient-to-b from-cyan-300/25 via-violet-400/20 to-transparent shadow-[0_0_30px_rgba(56,189,248,0.25)]"
                    style={{ transform: 'perspective(300px) rotateX(-25deg)' }}
                  />

                  {/* Cabin Back Wall with Fluted Lighting & Mirror */}
                  <div className="relative mx-6 flex flex-1 flex-col items-center justify-center rounded-xl border border-violet-300/20 bg-gradient-to-b from-violet-950/60 via-[#151336] to-[#0c0b22] px-4 shadow-inner">
                    {/* Vertical Ambient Light Strips */}
                    <div aria-hidden="true" className="absolute inset-y-3 left-3 w-0.5 rounded-full bg-gradient-to-b from-cyan-300/60 via-violet-400/50 to-transparent" />
                    <div aria-hidden="true" className="absolute inset-y-3 right-3 w-0.5 rounded-full bg-gradient-to-b from-cyan-300/60 via-violet-400/50 to-transparent" />

                    {/* Cabin Interior Status Emblem */}
                    <div className="flex flex-col items-center text-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-300/30 bg-violet-500/15 shadow-lg shadow-violet-500/20">
                        <span className="font-mono-tech text-2xl font-bold text-white">
                          {formatFloor(currentFloor)}
                        </span>
                      </div>
                      <p className="mt-2.5 text-xs font-medium text-violet-200">
                        {FLOOR_NAMES[currentFloor]}
                      </p>

                      {accessibility.wheelchairMode && (
                        <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/20 px-2.5 py-1 text-[11px] font-semibold text-emerald-200">
                          <Accessibility className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Wide Step-Free Entry</span>
                        </div>
                      )}
                      {accessibility.voiceControl && (
                        <div className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-cyan-200">
                          <Volume2 className="h-3 w-3" aria-hidden="true" />
                          <span>Voice Guidance On</span>
                        </div>
                      )}
                    </div>

                    {/* Brushed Metal Handrail */}
                    <div
                      aria-hidden="true"
                      className="mt-4 h-2 w-4/5 rounded-full bg-gradient-to-r from-slate-500 via-slate-200 to-slate-500 shadow-md"
                    />
                  </div>

                  {/* 3D Perspective Cabin Floor */}
                  <div
                    aria-hidden="true"
                    className="mx-3 mb-2 h-12 rounded-b-xl border-t border-violet-400/30 bg-gradient-to-b from-violet-900/40 to-[#060612]"
                    style={{ transform: 'perspective(300px) rotateX(28deg)' }}
                  >
                    <div className="mx-auto mt-2 h-1 w-2/3 rounded-full bg-cyan-400/40 blur-[1px]" />
                  </div>
                </div>

                {/* Animated Left & Right 3D Metallic Glass Doors */}
                <motion.div
                  initial={false}
                  animate={{ x: doorsOpen ? '-92%' : '0%' }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-y-0 left-0 z-20 flex w-1/2 items-center justify-end border-r border-violet-300/30 bg-gradient-to-br from-[#23214a] via-[#171636] to-[#0c0b20] p-3 shadow-2xl"
                >
                  {/* Smoked Glass Vision Panel */}
                  <div className="h-4/5 w-full rounded-xl border border-violet-300/20 bg-gradient-to-b from-violet-400/10 via-indigo-950/50 to-slate-950/80 p-2 backdrop-blur-sm">
                    <div className="h-full w-1/3 rounded-lg bg-gradient-to-r from-white/10 to-transparent" />
                  </div>
                  {/* Door Edge Gasket */}
                  <div className="ml-1.5 h-full w-1 rounded-full bg-slate-800" />
                </motion.div>

                <motion.div
                  initial={false}
                  animate={{ x: doorsOpen ? '92%' : '0%' }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-y-0 right-0 z-20 flex w-1/2 items-center justify-start border-l border-violet-300/30 bg-gradient-to-bl from-[#23214a] via-[#171636] to-[#0c0b20] p-3 shadow-2xl"
                >
                  {/* Door Edge Gasket */}
                  <div className="mr-1.5 h-full w-1 rounded-full bg-slate-800" />
                  {/* Smoked Glass Vision Panel */}
                  <div className="h-4/5 w-full rounded-xl border border-violet-300/20 bg-gradient-to-b from-violet-400/10 via-indigo-950/50 to-slate-950/80 p-2 backdrop-blur-sm">
                    <div className="ml-auto h-full w-1/3 rounded-lg bg-gradient-to-l from-white/10 to-transparent" />
                  </div>
                </motion.div>
              </div>

              {/* Interactive Door Controls Below 3D Frame */}
              <div className="mt-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onToggleDoors}
                  disabled={direction !== 'idle'}
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-violet-400/30 bg-violet-500/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500/25 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {doorsOpen ? (
                    <>
                      <DoorClosed className="h-4 w-4 text-violet-300" aria-hidden="true" />
                      <span>Close Doors</span>
                    </>
                  ) : (
                    <>
                      <DoorOpen className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                      <span>Open Doors</span>
                    </>
                  )}
                </button>

                <div className="rounded-xl border border-slate-700/70 bg-[#070817] px-3.5 py-2.5 text-xs font-medium text-slate-300">
                  Hold Time:{' '}
                  <span className="font-mono-tech font-bold text-cyan-300">
                    {accessibility.wheelchairMode ? '8.0s' : '3.5s'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
