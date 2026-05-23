import { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import type { CatConfig } from '../store/gameStore';
import { CatEditor } from './CatEditor';
import { CatPreviewScene } from '../three/CatPreviewScene';
import { defaultCat, randomCatConfig } from '../cat/randomCat';

export function CharacterCreator() {
  const setPlayer = useGameStore((s) => s.setPlayer);
  const [draft, setDraft] = useState<CatConfig>(() => ({
    ...defaultCat(),
    name: '',
  }));

  const update = (partial: Partial<CatConfig>) => setDraft((d) => ({ ...d, ...partial }));

  const canSave = draft.name.trim().length > 0;

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <header className="modal-header">
          <h1>Welcome to Build a Band!</h1>
          <p className="muted">First, let's make your cat. You'll be the lead vocalist.</p>
        </header>

        <div className="creator-body">
          <div className="creator-preview">
            <CatPreviewScene cat={draft} background="#fff0f3" height={280} />
            <button
              className="btn ghost"
              type="button"
              onClick={() => setDraft((d) => ({ ...randomCatConfig(), name: d.name || '' }))}
            >
              Surprise me
            </button>
          </div>
          <div className="creator-controls">
            <CatEditor cat={draft} onChange={update} />
          </div>
        </div>

        <footer className="modal-footer">
          <button
            className="btn primary"
            disabled={!canSave}
            onClick={() => setPlayer({ ...draft, name: draft.name.trim() || 'Mittens' })}
          >
            Start the band
          </button>
        </footer>
      </div>
    </div>
  );
}
