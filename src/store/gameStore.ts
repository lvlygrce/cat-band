import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { HatId, AccessoryId, Pattern } from '../data/catParts';
import type { RoleId } from '../data/roles';
import type { GenreId } from '../data/genres';
import type { VibeId } from '../data/vibes';

export type TabId = 'character' | 'find' | 'members' | 'perform';

export interface CatConfig {
  name: string;
  furColor: string;
  pattern: Pattern;
  eyeColor: string;
  hat: HatId;
  hatColor: string;
  accessory: AccessoryId;
  accessoryColor: string;
}

export interface Member {
  id: string;
  cat: CatConfig;
  role: RoleId;
  breed: string;
}

export interface Band {
  name: string;
  genre: GenreId;
  vibe: VibeId;
}

export const MAX_MEMBERS = 5;

interface GameState {
  player: CatConfig | null;
  members: Member[];
  band: Band;
  tab: TabId;
  performanceCount: number;
  setPlayer: (player: CatConfig) => void;
  updatePlayer: (partial: Partial<CatConfig>) => void;
  setTab: (tab: TabId) => void;
  addMember: (member: Member) => boolean;
  removeMember: (id: string) => void;
  setBand: (partial: Partial<Band>) => void;
  incrementPerformance: () => void;
  resetAll: () => void;
}

const defaultBand: Band = {
  name: '',
  genre: 'pop',
  vibe: 'sunny',
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      player: null,
      members: [],
      band: defaultBand,
      tab: 'character',
      performanceCount: 0,
      setPlayer: (player) => set({ player }),
      updatePlayer: (partial) =>
        set((s) => ({ player: s.player ? { ...s.player, ...partial } : s.player })),
      setTab: (tab) => set({ tab }),
      addMember: (member) => {
        if (get().members.length >= MAX_MEMBERS) return false;
        set((s) => ({ members: [...s.members, member] }));
        return true;
      },
      removeMember: (id) =>
        set((s) => ({ members: s.members.filter((m) => m.id !== id) })),
      setBand: (partial) => set((s) => ({ band: { ...s.band, ...partial } })),
      incrementPerformance: () =>
        set((s) => ({ performanceCount: s.performanceCount + 1 })),
      resetAll: () =>
        set({
          player: null,
          members: [],
          band: defaultBand,
          tab: 'character',
          performanceCount: 0,
        }),
    }),
    {
      name: 'build-a-band-save',
      version: 1,
    }
  )
);
