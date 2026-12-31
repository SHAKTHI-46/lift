import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, ArrowDown, Menu, X, Sparkles, ShieldAlert } from 'lucide-react';
import { DoorState, LiftDirection, formatFloor } from '../types/lift';

interface NavbarProps {
  currentFloor: number;
  direction: LiftDirection;
  doorState: DoorState;
  emergencyActive: boolean;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Operate Lift', href: '#operate' },
  { label: 'Live Status', href: '#live-status' },
  { label: 'History', href: '#history' },
  { label: 'Monitoring', href: '#monitoring' },
];

export function Navbar({ currentFloor, direction, doorState, emergencyActive }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-violet-500/20 bg-[#060714]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#home"
          className="group flex items-center gap-3 rounded-xl px-1.5 py-1 transition-transform hover:scale-[1.02]"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-purple-600 to-indigo-700 shadow-lg shadow-violet-600/40 ring-1 ring-white/25">
            <div className="flex flex-col items-center leading-none">
              <ArrowUp className="h-3.5 w-3.5 text-cyan-300" strokeWidth={2.75} />
              <ArrowDown className="-mt-1 h-3.5 w-3.5 text-violet-200" strokeWidth={2.75} />
            </div>
            <span className="absolute -right-1 -top-1 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-cyan-400" />
            </span>
          </div>
          <div>
            <span className="font-display text-xl font-bold tracking-tight text-white">
              Lift<span className="bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent">Sync</span>
            </span>
            <p className="text-[11px] font-medium tracking-wider text-violet-300/80 uppercase">
              Smart Operation
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-violet-500/15 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Live Mini Status Pill + Emergency Jump */}
        <div className="flex items-center gap-2.5">
          <a
            href="#live-status"
            aria-label={`Live lift status: Floor ${formatFloor(currentFloor)}, ${direction}`}
            className="hidden items-center gap-2.5 rounded-full border border-violet-400/30 bg-violet-950/50 px-3.5 py-1.5 text-xs font-medium text-violet-100 shadow-inner transition hover:border-violet-400/60 sm:flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            <span className="text-slate-300">Floor</span>
            <span className="font-mono-tech rounded bg-violet-500/30 px-1.5 py-0.5 text-sm font-bold text-white">
              {formatFloor(currentFloor)}
            </span>
            <span className="text-violet-300 capitalize">
              {direction === 'idle' ? (doorState === 'open' ? 'Doors Open' : 'Ready') : `Going ${direction}`}
            </span>
          </a>

          <a
            href="#emergency"
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              emergencyActive
                ? 'animate-pulse bg-rose-600 text-white shadow-lg shadow-rose-600/50'
                : 'border border-rose-500/40 bg-rose-500/15 text-rose-200 hover:bg-rose-500/30'
            }`}
          >
            <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
            <span>SOS</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-950/40 text-slate-200 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-violet-500/20 bg-[#090a1d]/95 md:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 py-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-slate-100 transition hover:bg-violet-500/20"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
