import { useGameStore } from '../store/gameStore';
import { CatEditor } from './CatEditor';
import { CatPreviewScene } from '../three/CatPreviewScene';
import { randomCatConfig } from '../cat/randomCat';

export function CharacterScreen() {
  const player = useGameStore((s) => s.player);
  const updatePlayer = useGameStore((s) => s.updatePlayer);
  const setPlayer = useGameStore((s) => s.setPlayer);
  const memberCount = useGameStore((s) => s.members.length);

  if (!player) return null;

  return (
    <div className="screen">
      <header className="screen-header">
        <div>
          <h1>{player.name}</h1>
          <p className="muted">Lead vocalist · {memberCount}/5 bandmates</p>
        </div>
        <button
          className="btn ghost"
          onClick={() => setPlayer({ ...randomCatConfig(), name: player.name })}
        >
          Randomize look
        </button>
      </header>

      <div className="two-col">
        <div className="col preview-col">
          <CatPreviewScene cat={player} height={420} />
          <p className="hint">Your cat fronts the band. Dress them up!</p>
        </div>
        <div className="col controls-col">
          <CatEditor cat={player} onChange={updatePlayer} />
        </div>
      </div>
    </div>
  );
}
