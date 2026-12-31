import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Accessibility,
  Eye,
  Maximize2,
  Mic,
  MicOff,
  Volume2,
  CheckCircle2,
} from 'lucide-react';
import { AccessibilitySettings } from '../types/lift';

interface AccessibilitySectionProps {
  settings: AccessibilitySettings;
  onToggleSetting: (key: keyof AccessibilitySettings) => void;
  onVoiceCommand: (command: string) => void;
}

const VOICE_PRESETS = [
  'Go to Floor 5',
  'Go to Floor 10',
  'Ground Floor',
  'Call Lift',
  'Open Doors',
];

export function AccessibilitySection({
  settings,
  onToggleSetting,
  onVoiceCommand,
}: AccessibilitySectionProps) {
  const [listening, setListening] = useState(false);
  const [lastHeard, setLastHeard] = useState<string | null>(null);

  const handleMicListen = () => {
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike }).webkitSpeechRecognition;

    if (!SpeechRec) {
      setLastHeard('Voice demo active — tap any quick phrase below!');
      return;
    }

    try {
      const recognition = new SpeechRec();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      setListening(true);

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        const transcript = event.results[0][0].transcript;
        setLastHeard(`Heard: "${transcript}"`);
        onVoiceCommand(transcript);
        setListening(false);
      };
      recognition.onerror = () => {
        setListening(false);
        setLastHeard('Microphone unavailable — tap any quick phrase below.');
      };
      recognition.onend = () => setListening(false);
      recognition.start();
    } catch {
      setListening(false);
      setLastHeard('Tap any quick voice phrase below to command the lift.');
    }
  };

  return (
    <section id="accessibility" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-200">
            <Accessibility className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Inclusive Mobility Design</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Designed for Every Passenger
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
            Simple, forgiving controls built for children, seniors, and people with disabilities.
            Every toggle below updates the live elevator controls immediately.
          </p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {/* Voice Control Card */}
        <motion.div
          whileHover={{ y: -4 }}
          className={`glass-panel flex flex-col justify-between rounded-3xl p-5 transition ${
            settings.voiceControl ? 'border-cyan-400/60 shadow-[0_0_30px_rgba(34,211,238,0.2)]' : ''
          }`}
        >
          <div>
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-300">
                <Volume2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.voiceControl}
                aria-label="Toggle Voice Control and Audio Guidance"
                onClick={() => onToggleSetting('voiceControl')}
                className={`relative inline-flex h-7 w-13 items-center rounded-full transition-colors ${
                  settings.voiceControl ? 'bg-cyan-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                    settings.voiceControl ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-white">
              Voice Control
            </h3>
            <p className="mt-1.5 text-sm text-slate-300">
              Speaks floor arrivals aloud and lets you command the lift hands-free.
            </p>
          </div>

          <div className="mt-4">
            <button
              type="button"
              onClick={handleMicListen}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                listening
                  ? 'animate-pulse bg-cyan-500 text-slate-950'
                  : 'border border-cyan-400/40 bg-cyan-500/15 text-cyan-100 hover:bg-cyan-500/25'
              }`}
            >
              {listening ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
              <span>{listening ? 'Listening...' : 'Speak Command'}</span>
            </button>
          </div>
        </motion.div>

        {/* Large Buttons Mode */}
        <motion.div
          whileHover={{ y: -4 }}
          className={`glass-panel flex flex-col justify-between rounded-3xl p-5 transition ${
            settings.largeButtons ? 'border-violet-400/70 shadow-[0_0_30px_rgba(139,92,246,0.25)]' : ''
          }`}
        >
          <div>
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/20 text-violet-300">
                <Maximize2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.largeButtons}
                aria-label="Toggle Large Buttons Mode"
                onClick={() => onToggleSetting('largeButtons')}
                className={`relative inline-flex h-7 w-13 items-center rounded-full transition-colors ${
                  settings.largeButtons ? 'bg-violet-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                    settings.largeButtons ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-white">
              Large Buttons
            </h3>
            <p className="mt-1.5 text-sm text-slate-300">
              Enlarges floor keys and action buttons for effortless tapping by seniors and kids.
            </p>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs font-medium text-violet-200">
            <CheckCircle2 className="h-4 w-4 text-violet-300" aria-hidden="true" />
            <span>{settings.largeButtons ? 'Oversized Keypad Active' : 'Standard Keypad Size'}</span>
          </div>
        </motion.div>

        {/* Wheelchair-Friendly Mode */}
        <motion.div
          whileHover={{ y: -4 }}
          className={`glass-panel flex flex-col justify-between rounded-3xl p-5 transition ${
            settings.wheelchairMode ? 'border-emerald-400/70 shadow-[0_0_30px_rgba(16,185,129,0.25)]' : ''
          }`}
        >
          <div>
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300">
                <Accessibility className="h-6 w-6" aria-hidden="true" />
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.wheelchairMode}
                aria-label="Toggle Wheelchair-Friendly Mode"
                onClick={() => onToggleSetting('wheelchairMode')}
                className={`relative inline-flex h-7 w-13 items-center rounded-full transition-colors ${
                  settings.wheelchairMode ? 'bg-emerald-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                    settings.wheelchairMode ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-white">
              Wheelchair-Friendly
            </h3>
            <p className="mt-1.5 text-sm text-slate-300">
              Extends door hold time to 8 seconds and activates step-free precision leveling.
            </p>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs font-medium text-emerald-200">
            <CheckCircle2 className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            <span>{settings.wheelchairMode ? '8.0s Extended Door Hold' : '3.5s Standard Door Hold'}</span>
          </div>
        </motion.div>

        {/* High Contrast Mode */}
        <motion.div
          whileHover={{ y: -4 }}
          className={`glass-panel flex flex-col justify-between rounded-3xl p-5 transition ${
            settings.highContrast ? 'border-amber-400/70 shadow-[0_0_30px_rgba(251,191,36,0.2)]' : ''
          }`}
        >
          <div>
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-300">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.highContrast}
                aria-label="Toggle High-Contrast Display"
                onClick={() => onToggleSetting('highContrast')}
                className={`relative inline-flex h-7 w-13 items-center rounded-full transition-colors ${
                  settings.highContrast ? 'bg-amber-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                    settings.highContrast ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-white">
              High Contrast
            </h3>
            <p className="mt-1.5 text-sm text-slate-300">
              Sharpens borders and boosts panel contrast for low-vision clarity.
            </p>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs font-medium text-amber-200">
            <CheckCircle2 className="h-4 w-4 text-amber-300" aria-hidden="true" />
            <span>{settings.highContrast ? 'High-Contrast Borders On' : 'Standard Glass Theme'}</span>
          </div>
        </motion.div>
      </div>

      {/* Quick Voice Command Bar */}
      <div className="glass-panel mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4">
        <div className="flex items-center gap-3">
          <Mic className="h-5 w-5 text-cyan-300" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-white">Quick Voice Commands</p>
            <p className="text-xs text-slate-300">
              {lastHeard ?? 'Tap any phrase to test instant voice-driven lift control:'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {VOICE_PRESETS.map((phrase) => (
            <button
              key={phrase}
              type="button"
              onClick={() => {
                setLastHeard(`Commanded: "${phrase}"`);
                onVoiceCommand(phrase);
              }}
              className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-100 transition hover:bg-cyan-500/25"
            >
              “{phrase}”
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

interface SpeechRecognitionEventLike {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
}
