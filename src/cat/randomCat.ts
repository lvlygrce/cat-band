import type { CatConfig, Member } from '../store/gameStore';
import {
  FUR_COLORS,
  PATTERNS,
  EYE_COLORS,
  HATS,
  ACCESSORIES,
  HAT_COLORS,
  ACCESSORY_COLORS,
  type HatId,
  type AccessoryId,
  type Pattern,
} from '../data/catParts';
import { ROLE_IDS } from '../data/roles';
import { randomCatName, randomBreed, randomId } from '../data/nameGen';

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function defaultCat(): CatConfig {
  return {
    name: 'Mittens',
    furColor: FUR_COLORS[0].hex,
    pattern: 'solid',
    eyeColor: EYE_COLORS[0].hex,
    hat: 'none',
    hatColor: HAT_COLORS[0],
    accessory: 'none',
    accessoryColor: ACCESSORY_COLORS[0],
  };
}

export function randomCatConfig(): CatConfig {
  const pattern = pick(PATTERNS).id as Pattern;
  const wantHat = Math.random() < 0.75;
  const wantAcc = Math.random() < 0.6;
  return {
    name: randomCatName(),
    furColor: pick(FUR_COLORS).hex,
    pattern,
    eyeColor: pick(EYE_COLORS).hex,
    hat: wantHat ? (pick(HATS.filter((h) => h.id !== 'none')).id as HatId) : 'none',
    hatColor: pick(HAT_COLORS),
    accessory: wantAcc
      ? (pick(ACCESSORIES.filter((a) => a.id !== 'none')).id as AccessoryId)
      : 'none',
    accessoryColor: pick(ACCESSORY_COLORS),
  };
}

export function randomCandidate(excludeRoles: Set<string> = new Set()): Member {
  const available = ROLE_IDS.filter((r) => !excludeRoles.has(r));
  const roles = available.length > 0 ? available : ROLE_IDS;
  return {
    id: randomId(),
    cat: randomCatConfig(),
    role: pick(roles),
    breed: randomBreed(),
  };
}
