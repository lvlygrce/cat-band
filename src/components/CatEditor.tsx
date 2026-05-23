import type { CatConfig } from '../store/gameStore';
import {
  FUR_COLORS,
  PATTERNS,
  EYE_COLORS,
  HATS,
  ACCESSORIES,
  HAT_COLORS,
  ACCESSORY_COLORS,
} from '../data/catParts';

interface Props {
  cat: CatConfig;
  onChange: (partial: Partial<CatConfig>) => void;
  showName?: boolean;
}

export function CatEditor({ cat, onChange, showName = true }: Props) {
  return (
    <div className="cat-editor">
      {showName && (
        <div className="field">
          <label className="field-label">Name</label>
          <input
            className="text-input"
            value={cat.name}
            maxLength={24}
            onChange={(e) => onChange({ name: e.target.value })}
            placeholder="Your cat's name"
          />
        </div>
      )}

      <div className="field">
        <label className="field-label">Fur colour</label>
        <div className="swatch-row">
          {FUR_COLORS.map((c) => (
            <button
              key={c.id}
              className={`swatch ${cat.furColor === c.hex ? 'selected' : ''}`}
              style={{ background: c.hex }}
              aria-label={c.label}
              onClick={() => onChange({ furColor: c.hex })}
            />
          ))}
        </div>
      </div>

      <div className="field">
        <label className="field-label">Pattern</label>
        <div className="chip-row">
          {PATTERNS.map((p) => (
            <button
              key={p.id}
              className={`chip ${cat.pattern === p.id ? 'selected' : ''}`}
              onClick={() => onChange({ pattern: p.id })}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <label className="field-label">Eyes</label>
        <div className="swatch-row">
          {EYE_COLORS.map((c) => (
            <button
              key={c.id}
              className={`swatch ${cat.eyeColor === c.hex ? 'selected' : ''}`}
              style={{ background: c.hex }}
              aria-label={c.label}
              onClick={() => onChange({ eyeColor: c.hex })}
            />
          ))}
        </div>
      </div>

      <div className="field">
        <label className="field-label">Hat</label>
        <div className="chip-row">
          {HATS.map((h) => (
            <button
              key={h.id}
              className={`chip ${cat.hat === h.id ? 'selected' : ''}`}
              onClick={() => onChange({ hat: h.id })}
            >
              {h.label}
            </button>
          ))}
        </div>
        {cat.hat !== 'none' && (
          <div className="swatch-row" style={{ marginTop: 8 }}>
            {HAT_COLORS.map((c) => (
              <button
                key={c}
                className={`swatch small ${cat.hatColor === c ? 'selected' : ''}`}
                style={{ background: c }}
                onClick={() => onChange({ hatColor: c })}
              />
            ))}
          </div>
        )}
      </div>

      <div className="field">
        <label className="field-label">Accessory</label>
        <div className="chip-row">
          {ACCESSORIES.map((a) => (
            <button
              key={a.id}
              className={`chip ${cat.accessory === a.id ? 'selected' : ''}`}
              onClick={() => onChange({ accessory: a.id })}
            >
              {a.label}
            </button>
          ))}
        </div>
        {cat.accessory !== 'none' && (
          <div className="swatch-row" style={{ marginTop: 8 }}>
            {ACCESSORY_COLORS.map((c) => (
              <button
                key={c}
                className={`swatch small ${cat.accessoryColor === c ? 'selected' : ''}`}
                style={{ background: c }}
                onClick={() => onChange({ accessoryColor: c })}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
