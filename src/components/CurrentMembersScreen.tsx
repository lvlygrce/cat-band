import { useGameStore, MAX_MEMBERS } from '../store/gameStore';
import { CatPortrait } from '../cat/CatPortrait';
import { ROLES } from '../data/roles';

export function CurrentMembersScreen() {
  const player = useGameStore((s) => s.player);
  const members = useGameStore((s) => s.members);
  const removeMember = useGameStore((s) => s.removeMember);
  const setTab = useGameStore((s) => s.setTab);

  return (
    <div className="screen">
      <header className="screen-header">
        <div>
          <h1>Current Band</h1>
          <p className="muted">
            {members.length}/{MAX_MEMBERS} bandmates · plus you on vocals.
          </p>
        </div>
        <div className="header-actions">
          {members.length < MAX_MEMBERS && (
            <button className="btn primary" onClick={() => setTab('find')}>
              Find more
            </button>
          )}
          {members.length > 0 && (
            <button className="btn primary outline" onClick={() => setTab('perform')}>
              Go perform
            </button>
          )}
        </div>
      </header>

      <div className="members-grid">
        {player && (
          <div className="member-card you">
            <CatPortrait cat={player} size={160} role="vocals" showInstrument />
            <h3>{player.name}</h3>
            <p className="role-line">
              <span className="role-emoji">{ROLES.vocals.emoji}</span>
              {ROLES.vocals.label} (you)
            </p>
          </div>
        )}

        {members.map((m) => (
          <div key={m.id} className="member-card">
            <CatPortrait cat={m.cat} size={160} role={m.role} showInstrument />
            <h3>{m.cat.name}</h3>
            <p className="muted small">{m.breed}</p>
            <p className="role-line">
              <span className="role-emoji">{ROLES[m.role].emoji}</span>
              {ROLES[m.role].label}
            </p>
            <button className="btn danger ghost" onClick={() => removeMember(m.id)}>
              Kick out
            </button>
          </div>
        ))}

        {members.length === 0 && (
          <div className="empty-state">
            <p>No bandmates yet.</p>
            <button className="btn primary" onClick={() => setTab('find')}>
              Hold auditions
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
