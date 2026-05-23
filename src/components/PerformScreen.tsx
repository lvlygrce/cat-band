import { useEffect, useRef, useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { GENRES, GENRE_IDS } from '../data/genres';
import { VIBES, VIBE_IDS } from '../data/vibes';
import { StageScene } from '../three/StageScene';
import { playPerformance } from '../audio/bandEngine';
import { randomBandName } from '../data/nameGen';
import { ROLES } from '../data/roles';

const PERFORMANCE_DURATION = 20;

export function PerformScreen() {
  const player = useGameStore((s) => s.player);
  const members = useGameStore((s) => s.members);
  const band = useGameStore((s) => s.band);
  const setBand = useGameStore((s) => s.setBand);
  const setTab = useGameStore((s) => s.setTab);
  const incrementPerformance = useGameStore((s) => s.incrementPerformance);

  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const beatRef = useRef<number>(0);
  const stopRef = useRef<(() => void) | null>(null);
  const tickRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (stopRef.current) stopRef.current();
      if (tickRef.current) cancelAnimationFrame(tickRef.current);
    };
  }, []);

  if (!player) return null;

  const start = async () => {
    if (isPlaying) return;
    const name = band.name.trim() || randomBandName();
    if (!band.name.trim()) setBand({ name });
    setIsPlaying(true);
    setElapsed(0);

    const startTime = performance.now();
    const tick = () => {
      const t = (performance.now() - startTime) / 1000;
      setElapsed(Math.min(t, PERFORMANCE_DURATION));
      if (t < PERFORMANCE_DURATION) {
        tickRef.current = requestAnimationFrame(tick);
      }
    };
    tickRef.current = requestAnimationFrame(tick);

    const handles = await playPerformance(
      band.genre,
      band.vibe,
      members,
      PERFORMANCE_DURATION,
      beatRef
    );
    stopRef.current = handles.stop;

    handles.promise.then(() => {
      setIsPlaying(false);
      stopRef.current = null;
      incrementPerformance();
    });
  };

  const stop = () => {
    if (stopRef.current) {
      stopRef.current();
      stopRef.current = null;
    }
    if (tickRef.current) cancelAnimationFrame(tickRef.current);
    setIsPlaying(false);
  };

  const genre = GENRES[band.genre];
  const vibe = VIBES[band.vibe];
  const progress = elapsed / PERFORMANCE_DURATION;
  const noMembers = members.length === 0;

  return (
    <div className="screen perform-screen">
      <header className="screen-header">
        <div>
          <h1>Perform</h1>
          <p className="muted">Set your branding, then take the stage for 20 seconds.</p>
        </div>
      </header>

      <div className="perform-layout">
        <div className="perform-controls">
          <div className="field">
            <label className="field-label">Band name</label>
            <div className="row">
              <input
                className="text-input"
                value={band.name}
                placeholder="Untitled Band"
                maxLength={36}
                onChange={(e) => setBand({ name: e.target.value })}
                disabled={isPlaying}
              />
              <button
                className="btn ghost"
                onClick={() => setBand({ name: randomBandName() })}
                disabled={isPlaying}
              >
                Random
              </button>
            </div>
          </div>

          <div className="field">
            <label className="field-label">Genre</label>
            <div className="chip-row wrap">
              {GENRE_IDS.map((id) => (
                <button
                  key={id}
                  className={`chip large ${band.genre === id ? 'selected' : ''}`}
                  onClick={() => setBand({ genre: id })}
                  disabled={isPlaying}
                >
                  <span className="chip-emoji">{GENRES[id].emoji}</span>
                  {GENRES[id].label}
                </button>
              ))}
            </div>
            <p className="hint small">{genre.description}</p>
          </div>

          <div className="field">
            <label className="field-label">Vibe</label>
            <div className="chip-row wrap">
              {VIBE_IDS.map((id) => (
                <button
                  key={id}
                  className={`chip large ${band.vibe === id ? 'selected' : ''}`}
                  onClick={() => setBand({ vibe: id })}
                  disabled={isPlaying}
                >
                  <span className="chip-emoji">{VIBES[id].emoji}</span>
                  {VIBES[id].label}
                </button>
              ))}
            </div>
            <p className="hint small">{vibe.description}</p>
          </div>

          <div className="lineup">
            <h4>Lineup</h4>
            <ul>
              <li>
                <span className="role-emoji">{ROLES.vocals.emoji}</span>
                <strong>{player.name}</strong> · Vocals
              </li>
              {members.map((m) => (
                <li key={m.id}>
                  <span className="role-emoji">{ROLES[m.role].emoji}</span>
                  <strong>{m.cat.name}</strong> · {ROLES[m.role].label}
                </li>
              ))}
              {noMembers && (
                <li className="muted small">
                  No bandmates yet.{' '}
                  <button className="link" onClick={() => setTab('find')}>
                    Audition some cats.
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="stage-wrap">
          <div className="stage-frame">
            <div className="stage-banner">
              <h2>{band.name.trim() || 'Untitled Band'}</h2>
              <div className="stage-meta">
                <span>{genre.emoji} {genre.label}</span>
                <span>·</span>
                <span>{vibe.emoji} {vibe.label}</span>
              </div>
            </div>
            <div className="stage-canvas">
              <StageScene
                player={player}
                members={members}
                genre={band.genre}
                vibe={band.vibe}
                isPlaying={isPlaying}
                beatRef={beatRef}
              />
            </div>
            <div className="stage-footer">
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress * 100}%` }} />
              </div>
              <div className="stage-actions">
                {isPlaying ? (
                  <button className="btn danger" onClick={stop}>
                    Stop
                  </button>
                ) : (
                  <button className="btn primary big" onClick={start}>
                    Perform! (20s)
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
