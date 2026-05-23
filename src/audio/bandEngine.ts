import * as Tone from 'tone';
import { GENRES, type GenreId } from '../data/genres';
import { VIBES, type VibeId } from '../data/vibes';
import type { Member } from '../store/gameStore';
import type { RoleId } from '../data/roles';

const NOTE_OFFSETS: Record<string, number[]> = {
  rock: [0, 7, 12, 7],
  pop: [0, 4, 7, 12],
  jazz: [0, 3, 7, 10],
  lofi: [0, 5, 7, 10],
  punk: [0, 7, 12, 7],
  synthwave: [0, 5, 7, 12],
};

function transposeNote(note: string, semitones: number): string {
  const freq = Tone.Frequency(note).transpose(semitones);
  return freq.toNote();
}

interface PerformanceHandles {
  stop: () => void;
  promise: Promise<void>;
}

export interface BeatRef {
  current: number;
}

export async function playPerformance(
  genreId: GenreId,
  vibeId: VibeId,
  members: Member[],
  durationSec: number = 20,
  beatRef?: BeatRef,
  onBeat?: (beat: number) => void
): Promise<PerformanceHandles> {
  await Tone.start();

  const genre = GENRES[genreId];
  const vibe = VIBES[vibeId];
  const bpm = genre.tempo * vibe.tempoMul;
  Tone.Transport.bpm.value = bpm;

  const reverb = new Tone.Reverb({ decay: 2 + vibe.reverb * 4, wet: vibe.reverb }).toDestination();
  await reverb.generate();

  const filter = new Tone.Filter({ frequency: vibe.filterCutoff, type: 'lowpass', Q: 0.7 }).connect(reverb);

  const masterGain = new Tone.Gain(0.85).connect(filter);

  const kick = new Tone.MembraneSynth({
    pitchDecay: 0.05,
    octaves: 6,
    envelope: { attack: 0.001, decay: 0.4, sustain: 0.01, release: 1.2 },
  }).connect(masterGain);

  const snare = new Tone.NoiseSynth({
    noise: { type: 'white' },
    envelope: { attack: 0.001, decay: 0.18, sustain: 0 },
    volume: -8,
  }).connect(masterGain);

  const hat = new Tone.NoiseSynth({
    noise: { type: 'white' },
    envelope: { attack: 0.001, decay: 0.05, sustain: 0 },
    volume: -22,
  }).connect(masterGain);

  const roles = new Set<RoleId>(members.map((m) => m.role));
  roles.add('vocals');

  const bass = new Tone.MonoSynth({
    oscillator: { type: genre.bassSynth },
    envelope: { attack: 0.02, decay: 0.2, sustain: 0.4, release: 0.4 },
    filterEnvelope: { attack: 0.01, decay: 0.2, sustain: 0.3, release: 0.5, baseFrequency: 200, octaves: 2.5 },
    volume: -8,
  }).connect(masterGain);

  const keysSynth = new Tone.PolySynth(Tone.Synth, {
    oscillator: { type: 'triangle' },
    envelope: { attack: 0.02, decay: 0.3, sustain: 0.4, release: 1 },
    volume: -14,
  }).connect(masterGain);

  const leadSynth = new Tone.PolySynth(Tone.Synth, {
    oscillator: { type: genre.leadSynth },
    envelope: { attack: 0.01, decay: 0.18, sustain: 0.2, release: 0.5 },
    volume: -10,
  }).connect(masterGain);

  const vocalSynth = new Tone.Synth({
    oscillator: { type: 'sine' },
    envelope: { attack: 0.04, decay: 0.4, sustain: 0.6, release: 0.8 },
    volume: -12,
  }).connect(masterGain);

  const saxSynth = new Tone.MonoSynth({
    oscillator: { type: 'sawtooth' },
    envelope: { attack: 0.05, decay: 0.3, sustain: 0.7, release: 0.6 },
    filterEnvelope: { attack: 0.02, decay: 0.3, sustain: 0.4, release: 0.6, baseFrequency: 400, octaves: 3 },
    volume: -14,
  }).connect(masterGain);

  const progression = genre.chordProgression;
  const offsets = NOTE_OFFSETS[genre.drumPattern] ?? [0, 4, 7, 12];

  let totalSteps = 0;

  const drumLoop = new Tone.Loop((time) => {
    const step = totalSteps % 16;
    switch (genre.drumPattern) {
      case 'rock':
      case 'pop':
        if (step % 4 === 0) kick.triggerAttackRelease('C1', '8n', time);
        if (step % 8 === 4) snare.triggerAttackRelease('16n', time);
        if (step % 2 === 0) hat.triggerAttackRelease('32n', time);
        break;
      case 'punk':
        if (step % 2 === 0) kick.triggerAttackRelease('C1', '16n', time);
        if (step % 4 === 2) snare.triggerAttackRelease('16n', time);
        hat.triggerAttackRelease('32n', time);
        break;
      case 'jazz':
        if (step % 4 === 0) kick.triggerAttackRelease('C1', '16n', time);
        if (step % 8 === 4) snare.triggerAttackRelease('32n', time);
        if (step % 3 === 0) hat.triggerAttackRelease('32n', time);
        break;
      case 'lofi':
        if (step === 0 || step === 8) kick.triggerAttackRelease('C1', '8n', time);
        if (step === 4 || step === 12) snare.triggerAttackRelease('16n', time);
        if (step % 4 === 2) hat.triggerAttackRelease('32n', time);
        break;
      case 'synthwave':
        if (step % 4 === 0) kick.triggerAttackRelease('C1', '8n', time);
        if (step % 8 === 4) snare.triggerAttackRelease('16n', time);
        if (step % 2 === 1) hat.triggerAttackRelease('32n', time);
        break;
    }
    totalSteps += 1;
  }, '16n');
  drumLoop.start(0);

  const chordLoop = new Tone.Loop((time) => {
    const idx = Math.floor(totalSteps / 16) % progression.length;
    const root = progression[idx];
    const beatVal = ((totalSteps / 16) % progression.length) / progression.length;
    if (beatRef) beatRef.current = beatVal;
    if (onBeat) {
      Tone.Draw.schedule(() => onBeat(beatVal), time);
    }

    if (roles.has('bass')) {
      bass.triggerAttackRelease(root, '2n', time);
    }
    if (roles.has('keys') || roles.has('synth')) {
      const chord = offsets.slice(0, 3).map((o) => transposeNote(root, o + 12));
      const synth = roles.has('synth') ? leadSynth : keysSynth;
      synth.triggerAttackRelease(chord, '2n', time);
    }
  }, '1m');
  chordLoop.start(0);

  const leadLoop = new Tone.Loop((time) => {
    const idx = Math.floor(totalSteps / 16) % progression.length;
    const root = progression[idx];
    const step = totalSteps % 16;

    if (roles.has('leadGuitar') || roles.has('synth')) {
      if (step % 4 === 0 || step % 4 === 2) {
        const semi = offsets[(step / 2) % offsets.length] + 24;
        const note = transposeNote(root, semi);
        leadSynth.triggerAttackRelease(note, '8n', time);
      }
    }
    if (roles.has('vocals')) {
      if (step === 0 || step === 6 || step === 10) {
        const semi = offsets[step % offsets.length] + 24;
        const note = transposeNote(root, semi);
        vocalSynth.triggerAttackRelease(note, '4n', time);
      }
    }
    if (roles.has('sax')) {
      if (step === 4 || step === 12) {
        const semi = offsets[(step / 4) % offsets.length] + 19;
        const note = transposeNote(root, semi);
        saxSynth.triggerAttackRelease(note, '4n', time);
      }
    }
  }, '16n');
  leadLoop.start('1m');

  Tone.Transport.start();

  let stopped = false;
  let resolvePromise: (() => void) | null = null;

  const stop = () => {
    if (stopped) return;
    stopped = true;
    drumLoop.stop();
    chordLoop.stop();
    leadLoop.stop();
    Tone.Transport.stop();
    Tone.Transport.cancel();
    setTimeout(() => {
      [kick, snare, hat, bass, keysSynth, leadSynth, vocalSynth, saxSynth].forEach((s) =>
        s.dispose()
      );
      masterGain.dispose();
      filter.dispose();
      reverb.dispose();
    }, 250);
    if (resolvePromise) resolvePromise();
  };

  const promise = new Promise<void>((resolve) => {
    resolvePromise = resolve;
    Tone.Transport.scheduleOnce(() => {
      stop();
    }, `+${durationSec}`);
  });

  return { stop, promise };
}
