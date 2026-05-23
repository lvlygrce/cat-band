export type GenreId = 'rock' | 'pop' | 'jazz' | 'lofi' | 'punk' | 'synthwave';

export interface Genre {
  id: GenreId;
  label: string;
  emoji: string;
  tempo: number;
  description: string;
  accent: string;
  chordProgression: string[];
  drumPattern: 'rock' | 'pop' | 'jazz' | 'lofi' | 'punk' | 'synthwave';
  leadSynth: 'square' | 'sawtooth' | 'sine' | 'triangle' | 'fmsine' | 'pulse';
  bassSynth: 'sawtooth' | 'square' | 'triangle';
}

export const GENRES: Record<GenreId, Genre> = {
  rock: {
    id: 'rock',
    label: 'Rock',
    emoji: '🎸',
    tempo: 124,
    description: 'Loud guitars and louder cats.',
    accent: '#e74c5b',
    chordProgression: ['E2', 'A2', 'B2', 'A2'],
    drumPattern: 'rock',
    leadSynth: 'sawtooth',
    bassSynth: 'sawtooth',
  },
  pop: {
    id: 'pop',
    label: 'Pop',
    emoji: '⭐',
    tempo: 110,
    description: 'Sparkly hooks and stadium cheers.',
    accent: '#f0b7c4',
    chordProgression: ['C3', 'G2', 'A2', 'F2'],
    drumPattern: 'pop',
    leadSynth: 'triangle',
    bassSynth: 'triangle',
  },
  jazz: {
    id: 'jazz',
    label: 'Jazz',
    emoji: '🎷',
    tempo: 96,
    description: 'Smooth, smoky alleyway cats.',
    accent: '#8a5a3b',
    chordProgression: ['D3', 'G2', 'C3', 'F2'],
    drumPattern: 'jazz',
    leadSynth: 'fmsine',
    bassSynth: 'triangle',
  },
  lofi: {
    id: 'lofi',
    label: 'Lo-fi',
    emoji: '🌙',
    tempo: 78,
    description: 'Chill beats to nap to.',
    accent: '#c8b4e0',
    chordProgression: ['F2', 'A2', 'D3', 'C3'],
    drumPattern: 'lofi',
    leadSynth: 'sine',
    bassSynth: 'triangle',
  },
  punk: {
    id: 'punk',
    label: 'Punk',
    emoji: '⚡',
    tempo: 168,
    description: 'Fast, fuzzy, fearless felines.',
    accent: '#2b2440',
    chordProgression: ['E2', 'G2', 'A2', 'D2'],
    drumPattern: 'punk',
    leadSynth: 'square',
    bassSynth: 'square',
  },
  synthwave: {
    id: 'synthwave',
    label: 'Synthwave',
    emoji: '🌆',
    tempo: 102,
    description: 'Neon nights, retro cats.',
    accent: '#9a5be0',
    chordProgression: ['A2', 'F2', 'C3', 'G2'],
    drumPattern: 'synthwave',
    leadSynth: 'pulse',
    bassSynth: 'sawtooth',
  },
};

export const GENRE_IDS: GenreId[] = Object.keys(GENRES) as GenreId[];
