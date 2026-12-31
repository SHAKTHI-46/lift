export type LiftDirection = 'up' | 'down' | 'idle';

export type DoorState = 'closed' | 'opening' | 'open' | 'closing';

export interface AccessibilitySettings {
  voiceControl: boolean;
  largeButtons: boolean;
  wheelchairMode: boolean;
  highContrast: boolean;
}

export interface TripRecord {
  id: string;
  fromFloor: number;
  toFloor: number;
  direction: 'up' | 'down';
  durationSec: number;
  timestamp: string;
  mode: string;
}

export const FLOOR_LABELS: Record<number, string> = {
  0: 'G',
  1: '1',
  2: '2',
  3: '3',
  4: '4',
  5: '5',
  6: '6',
  7: '7',
  8: '8',
  9: '9',
  10: '10',
};

export const FLOOR_NAMES: Record<number, string> = {
  0: 'Ground Lobby',
  1: 'Level 1 · Reception',
  2: 'Level 2 · Wellness',
  3: 'Level 3 · Innovation',
  4: 'Level 4 · Studios',
  5: 'Level 5 · Atrium',
  6: 'Level 6 · Suites',
  7: 'Level 7 · Lounge',
  8: 'Level 8 · Observatory',
  9: 'Level 9 · Executive',
  10: 'Level 10 · Sky Deck',
};

export function formatFloor(floor: number): string {
  return floor === 0 ? 'G' : String(floor);
}
