import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LiftControlDashboard } from './components/LiftControlDashboard';
import { LiveShaftVisualizer } from './components/LiveShaftVisualizer';
import { AccessibilitySection } from './components/AccessibilitySection';
import { EmergencySection } from './components/EmergencySection';
import { HistoryAndMonitoringSection } from './components/HistoryAndMonitoringSection';
import { ArrivalNotification } from './components/ArrivalNotification';
import {
  AccessibilitySettings,
  DoorState,
  LiftDirection,
  TripRecord,
  formatFloor,
} from './types/lift';
import { playArrivalChime, speakAnnouncement } from './utils/sound';

const INITIAL_HISTORY: TripRecord[] = [
  {
    id: 'trip-1',
    fromFloor: 0,
    toFloor: 7,
    direction: 'up',
    durationSec: 7,
    timestamp: 'Just now',
    mode: 'Standard',
  },
  {
    id: 'trip-2',
    fromFloor: 7,
    toFloor: 2,
    direction: 'down',
    durationSec: 5,
    timestamp: '12 mins ago',
    mode: 'Wheelchair-Friendly',
  },
  {
    id: 'trip-3',
    fromFloor: 2,
    toFloor: 10,
    direction: 'up',
    durationSec: 8,
    timestamp: '28 mins ago',
    mode: 'Voice Guided',
  },
];

export default function App() {
  const [currentFloor, setCurrentFloor] = useState<number>(0);
  const [userFloor, setUserFloor] = useState<number>(0);
  const [targetFloor, setTargetFloor] = useState<number | null>(null);
  const [queuedFloors, setQueuedFloors] = useState<number[]>([]);
  const [direction, setDirection] = useState<LiftDirection>('idle');
  const [doorState, setDoorState] = useState<DoorState>('open');
  const [arrivedFloor, setArrivedFloor] = useState<number | null>(null);
  const [emergencyActive, setEmergencyActive] = useState<boolean>(false);

  const [accessibility, setAccessibility] = useState<AccessibilitySettings>({
    voiceControl: false,
    largeButtons: false,
    wheelchairMode: false,
    highContrast: false,
  });

  const [history, setHistory] = useState<TripRecord[]>(INITIAL_HISTORY);

  const tripStartFloorRef = useRef<number>(0);
  const doorTimerRef = useRef<number | null>(null);
  const notifyTimerRef = useRef<number | null>(null);

  // Support direct URL paths (e.g. /operate, /live-status, /history, /monitoring)
  useEffect(() => {
    const slug = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
    if (!slug) return;
    const validSections = new Set([
      'home',
      'operate',
      'live-status',
      'accessibility',
      'emergency',
      'history',
      'monitoring',
    ]);
    if (validSections.has(slug)) {
      const targetEl = document.getElementById(slug);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  const clearDoorTimer = () => {
    if (doorTimerRef.current !== null) {
      window.clearTimeout(doorTimerRef.current);
      doorTimerRef.current = null;
    }
  };

  const showArrivalBanner = useCallback(
    (floor: number) => {
      setArrivedFloor(floor);
      playArrivalChime();
      speakAnnouncement(
        `Arrived at ${floor === 0 ? 'Ground Floor' : `Floor ${floor}`}. Doors opening.`,
        accessibility.voiceControl
      );
      if (notifyTimerRef.current !== null) {
        window.clearTimeout(notifyTimerRef.current);
      }
      notifyTimerRef.current = window.setTimeout(() => {
        setArrivedFloor(null);
      }, 4500);
    },
    [accessibility.voiceControl]
  );

  // Dispatch lift to a floor
  const dispatchToFloor = useCallback(
    (floor: number) => {
      if (floor < 0 || floor > 10) return;

      if (floor === currentFloor && targetFloor === null) {
        clearDoorTimer();
        setDoorState('open');
        showArrivalBanner(floor);
        return;
      }

      if (targetFloor === null) {
        clearDoorTimer();
        tripStartFloorRef.current = currentFloor;
        setDoorState('closed');
        setTargetFloor(floor);
        setDirection(floor > currentFloor ? 'up' : 'down');
        speakAnnouncement(
          `Moving ${floor > currentFloor ? 'up' : 'down'} to ${floor === 0 ? 'Ground Floor' : `Floor ${floor}`}.`,
          accessibility.voiceControl
        );
      } else if (floor !== targetFloor && !queuedFloors.includes(floor)) {
        setQueuedFloors((prev) => [...prev, floor]);
      }
    },
    [accessibility.voiceControl, currentFloor, queuedFloors, showArrivalBanner, targetFloor]
  );

  // Step-by-step vertical movement simulation
  useEffect(() => {
    if (targetFloor === null) return;

    if (currentFloor === targetFloor) {
      const startFloor = tripStartFloorRef.current;
      const dist = Math.abs(targetFloor - startFloor);
      if (dist > 0) {
        const modeLabel = accessibility.wheelchairMode
          ? 'Wheelchair-Friendly'
          : accessibility.voiceControl
            ? 'Voice Guided'
            : 'Standard';
        setHistory((prev) => [
          {
            id: `trip-${Date.now()}`,
            fromFloor: startFloor,
            toFloor: targetFloor,
            direction: targetFloor > startFloor ? 'up' : 'down',
            durationSec: Math.max(1, dist),
            timestamp: 'Just now',
            mode: modeLabel,
          },
          ...prev,
        ]);
      }

      setDirection('idle');
      setDoorState('open');
      setTargetFloor(null);
      showArrivalBanner(targetFloor);
      return;
    }

    const stepDir = targetFloor > currentFloor ? 1 : -1;
    setDirection(stepDir > 0 ? 'up' : 'down');
    setDoorState('closed');

    const stepTimer = window.setTimeout(() => {
      setCurrentFloor((prev) => prev + stepDir);
    }, 850);

    return () => window.clearTimeout(stepTimer);
  }, [
    accessibility.voiceControl,
    accessibility.wheelchairMode,
    currentFloor,
    showArrivalBanner,
    targetFloor,
  ]);

  // Process queued floors or auto-close doors after hold duration when idle
  useEffect(() => {
    if (targetFloor !== null) return;

    const hasQueue = queuedFloors.length > 0;
    if (!hasQueue && doorState !== 'open') return;

    const holdMs = accessibility.wheelchairMode ? 8000 : 3500;
    clearDoorTimer();
    doorTimerRef.current = window.setTimeout(() => {
      if (queuedFloors.length > 0) {
        const [nextFloor, ...rest] = queuedFloors;
        setQueuedFloors(rest);
        if (nextFloor !== currentFloor) {
          tripStartFloorRef.current = currentFloor;
          setDoorState('closed');
          setTargetFloor(nextFloor);
          setDirection(nextFloor > currentFloor ? 'up' : 'down');
          speakAnnouncement(
            `Moving ${nextFloor > currentFloor ? 'up' : 'down'} to ${nextFloor === 0 ? 'Ground Floor' : `Floor ${nextFloor}`}.`,
            accessibility.voiceControl
          );
        }
      } else {
        setDoorState('closed');
      }
    }, holdMs);

    return () => clearDoorTimer();
  }, [
    accessibility.voiceControl,
    accessibility.wheelchairMode,
    currentFloor,
    doorState,
    queuedFloors,
    targetFloor,
  ]);

  const etaSeconds =
    targetFloor !== null ? Math.abs(targetFloor - currentFloor) : 0;

  const handleToggleDoors = () => {
    if (direction !== 'idle') return;
    clearDoorTimer();
    setDoorState((prev) => (prev === 'open' ? 'closed' : 'open'));
  };

  const handleRequestDirection = (dir: 'up' | 'down') => {
    const nextFloor =
      dir === 'up'
        ? Math.min(10, currentFloor + 1)
        : Math.max(0, currentFloor - 1);
    if (nextFloor !== currentFloor) {
      dispatchToFloor(nextFloor);
    } else {
      setDoorState('open');
      showArrivalBanner(currentFloor);
    }
  };

  const handleCallLift = () => {
    dispatchToFloor(userFloor);
  };

  const handleQuickDemoRide = () => {
    const demoTarget = currentFloor === 8 ? 0 : 8;
    dispatchToFloor(demoTarget);
    document.getElementById('operate')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleToggleSetting = (key: keyof AccessibilitySettings) => {
    setAccessibility((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      if (key === 'voiceControl' && next.voiceControl) {
        speakAnnouncement('Voice control enabled.', true);
      }
      return next;
    });
  };

  const handleVoiceCommand = (rawCommand: string) => {
    const cmd = rawCommand.toLowerCase();
    if (cmd.includes('ground') || cmd.includes('lobby')) {
      dispatchToFloor(0);
      return;
    }
    if (cmd.includes('open')) {
      if (direction === 'idle') setDoorState('open');
      return;
    }
    if (cmd.includes('close')) {
      if (direction === 'idle') setDoorState('closed');
      return;
    }
    if (cmd.includes('call')) {
      handleCallLift();
      return;
    }
    const match = cmd.match(/\b(10|[0-9])\b/);
    if (match) {
      dispatchToFloor(Number(match[1]));
    }
  };

  const handleTriggerSOS = () => {
    setEmergencyActive(true);
    speakAnnouncement(
      `Emergency alert activated at Floor ${formatFloor(currentFloor)}. Connecting to security.`,
      true
    );
  };

  const handleCancelSOS = () => {
    setEmergencyActive(false);
    speakAnnouncement('Emergency alert cleared.', accessibility.voiceControl);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#060714] text-slate-100">
      {/* Skip Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Floating Futuristic Background Elements */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -25, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-32 -top-32 h-[480px] w-[480px] rounded-full bg-violet-700/20 blur-[130px]"
        />
        <motion.div
          animate={{ x: [0, -35, 0], y: [0, 30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[-10%] top-[25%] h-[520px] w-[520px] rounded-full bg-indigo-700/20 blur-[140px]"
        />
        <motion.div
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[-10%] left-[30%] h-[420px] w-[420px] rounded-full bg-purple-600/15 blur-[130px]"
        />
      </div>

      <Navbar
        currentFloor={currentFloor}
        direction={direction}
        doorState={doorState}
        emergencyActive={emergencyActive}
      />

      <main id="main-content" className="relative z-10">
        <HeroSection
          currentFloor={currentFloor}
          direction={direction}
          doorState={doorState}
          accessibility={accessibility}
          onToggleDoors={handleToggleDoors}
          onQuickDemoRide={handleQuickDemoRide}
        />

        {/* Interactive Control Dashboard + Live Vertical Shaft */}
        <section
          id="operate"
          className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8"
        >
          <div className="lg:col-span-7">
            <LiftControlDashboard
              currentFloor={currentFloor}
              targetFloor={targetFloor}
              userFloor={userFloor}
              direction={direction}
              doorState={doorState}
              etaSeconds={etaSeconds}
              queuedFloors={queuedFloors}
              accessibility={accessibility}
              onSelectUserFloor={setUserFloor}
              onSelectFloor={dispatchToFloor}
              onRequestDirection={handleRequestDirection}
              onCallLift={handleCallLift}
            />
          </div>

          <div className="lg:col-span-5">
            <LiveShaftVisualizer
              currentFloor={currentFloor}
              targetFloor={targetFloor}
              userFloor={userFloor}
              direction={direction}
              doorState={doorState}
              accessibility={accessibility}
              onSelectFloor={dispatchToFloor}
            />
          </div>
        </section>

        <AccessibilitySection
          settings={accessibility}
          onToggleSetting={handleToggleSetting}
          onVoiceCommand={handleVoiceCommand}
        />

        <EmergencySection
          currentFloor={currentFloor}
          emergencyActive={emergencyActive}
          onTriggerSOS={handleTriggerSOS}
          onCancelSOS={handleCancelSOS}
        />

        <HistoryAndMonitoringSection
          history={history}
          currentFloor={currentFloor}
          targetFloor={targetFloor}
          direction={direction}
          doorState={doorState}
          emergencyActive={emergencyActive}
        />
      </main>

      <footer className="relative z-10 border-t border-violet-500/20 bg-[#050611]/90 py-8 text-center text-xs text-slate-400">
        <p>
          <span className="font-semibold text-violet-300">LiftSync</span> — Smart Lift Operation System · Designed for Universal Accessibility
        </p>
      </footer>

      <ArrivalNotification
        arrivedFloor={arrivedFloor}
        onDismiss={() => setArrivedFloor(null)}
      />
    </div>
  );
}
