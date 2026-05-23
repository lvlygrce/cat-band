# Build a Band

A cute, fully playable web game where you customise a cat, audition cats for your band, then take the stage for a 20-second procedurally generated performance.

Built per the PRD (`build a band`, owner: andrew & grace).

## Stack

- **Vite + React 18 + TypeScript** — app framework
- **Three.js via `@react-three/fiber`** — animated cat sprites on the performance stage (orthographic camera, footlights pulsing on the beat, confetti particles)
- **Tone.js** — procedurally generated music per genre/vibe; no audio assets to ship
- **Zustand** — tiny state store, persisted to `localStorage` so your band survives page reloads
- **HTML5 Canvas** — procedural cat textures (fur, pattern, eyes, hat, accessory, instrument), baked into Three.js textures or rendered directly in cards

## Setup

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`.

`npm run build && npm run preview` to ship a production build.

## How to play

1. **Make your cat.** First load asks you to name and dress your cat. You're the lead vocalist.
2. **Character tab.** Tweak your fur, pattern, eyes, hat, and accessory any time.
3. **Find Member tab.** Three random cats audition; Accept or Pass. Up to 5 bandmates.
4. **Members tab.** See who's in your band. Kick anyone you regret.
5. **Perform tab.** Set a band name (or hit Random), pick a genre (Rock / Pop / Jazz / Lo-fi / Punk / Synthwave) and a vibe (Chill / Hype / Edgy / Dreamy / Sunny), then hit **Perform!** Lights flash, cats bop, and a 20-second jam plays. Each combination of members + genre + vibe produces a different jam.

## Replay loop (for 15-min sessions)

- 6 genres × 5 vibes × different roster combinations = a *lot* of distinct performances.
- Re-rolling auditions costs nothing; collect favourites.
- Dressing up cats is satisfying and changes the stage visuals.

## Project structure

- `src/store/gameStore.ts` — Zustand store, persisted
- `src/data/` — catalogues for fur colours, hats, accessories, roles, genres, vibes, name generator
- `src/cat/CatTexture.ts` — Canvas2D-based procedural cat rendering
- `src/cat/CatPortrait.tsx` — DOM canvas portrait for cards and editors
- `src/three/CatSprite.tsx` — Three.js sprite wrapping the cat texture, with idle/beat animation
- `src/three/StageScene.tsx` — full stage scene (backdrop, footlights, confetti, band line-up)
- `src/audio/bandEngine.ts` — Tone.js drum/bass/keys/lead/vocal/sax engine driven by genre + vibe
- `src/components/` — screens (Character, Find, Members, Perform), TabBar, CatEditor, CharacterCreator

## Non-goals (per PRD)

- No payments, no accounts, no mobile-first layout (desktop only).
