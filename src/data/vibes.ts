export type VibeId = 'chill' | 'hype' | 'edgy' | 'dreamy' | 'sunny';

export interface Vibe {
  id: VibeId;
  label: string;
  emoji: string;
  description: string;
  tempoMul: number;
  reverb: number;
  filterCutoff: number;
  lightColor: string;
  bgColor: string;
}

export const VIBES: Record<VibeId, Vibe> = {
  chill: {
    id: 'chill',
    label: 'Chill',
    emoji: '🌊',
    description: 'Laid-back tail wags.',
    tempoMul: 0.9,
    reverb: 0.4,
    filterCutoff: 1800,
    lightColor: '#a9d2f0',
    bgColor: '#1e2944',
  },
  hype: {
    id: 'hype',
    label: 'Hype',
    emoji: '🔥',
    description: 'Crowd-surfing kittens.',
    tempoMul: 1.15,
    reverb: 0.15,
    filterCutoff: 4500,
    lightColor: '#ff8a4c',
    bgColor: '#3a1f2c',
  },
  edgy: {
    id: 'edgy',
    label: 'Edgy',
    emoji: '🖤',
    description: 'Eyeliner and attitude.',
    tempoMul: 1.05,
    reverb: 0.2,
    filterCutoff: 3000,
    lightColor: '#9a5be0',
    bgColor: '#1a1424',
  },
  dreamy: {
    id: 'dreamy',
    label: 'Dreamy',
    emoji: '🌙',
    description: 'Floating, twinkly, gentle.',
    tempoMul: 0.85,
    reverb: 0.65,
    filterCutoff: 1400,
    lightColor: '#f0b7c4',
    bgColor: '#2a1f3a',
  },
  sunny: {
    id: 'sunny',
    label: 'Sunny',
    emoji: '☀️',
    description: 'Warm and toe-tapping.',
    tempoMul: 1.0,
    reverb: 0.25,
    filterCutoff: 3500,
    lightColor: '#f3c945',
    bgColor: '#2f2a18',
  },
};

export const VIBE_IDS: VibeId[] = Object.keys(VIBES) as VibeId[];
