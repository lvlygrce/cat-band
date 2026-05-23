import { useState, useEffect } from 'react';
import { useGameStore, MAX_MEMBERS } from '../store/gameStore';
import type { Member } from '../store/gameStore';
import { CatPortrait } from '../cat/CatPortrait';
import { randomCandidate } from '../cat/randomCat';
import { ROLES } from '../data/roles';

function rollCandidates(): Member[] {
  const used = new Set<string>();
  return [0, 1, 2].map(() => {
    const c = randomCandidate(used);
    used.add(c.role);
    return c;
  });
}

export function FindMembersScreen() {
  const members = useGameStore((s) => s.members);
  const addMember = useGameStore((s) => s.addMember);
  const setTab = useGameStore((s) => s.setTab);
  const [candidates, setCandidates] = useState<Member[]>(() => rollCandidates());
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (feedback) {
      const t = setTimeout(() => setFeedback(null), 1800);
      return () => clearTimeout(t);
    }
  }, [feedback]);

  const remaining = MAX_MEMBERS - members.length;
  const full = remaining <= 0;

  const replaceOne = (id: string) => {
    setCandidates((cs) => {
      const used = new Set(cs.filter((c) => c.id !== id).map((c) => c.role));
      return cs.map((c) => (c.id === id ? randomCandidate(used) : c));
    });
  };

  const handleAccept = (c: Member) => {
    if (full) {
      setFeedback('Your band is full! Kick someone first.');
      return;
    }
    const ok = addMember(c);
    if (ok) {
      setFeedback(`${c.cat.name} joined as ${ROLES[c.role].label}!`);
      replaceOne(c.id);
    }
  };

  const handlePass = (c: Member) => {
    replaceOne(c.id);
  };

  return (
    <div className="screen">
      <header className="screen-header">
        <div>
          <h1>Find a Member</h1>
          <p className="muted">
            {full
              ? 'Your band is full. Visit Members to make space.'
              : `Audition cats for your band — ${remaining} spot${remaining === 1 ? '' : 's'} left.`}
          </p>
        </div>
        <div className="header-actions">
          <button className="btn ghost" onClick={() => setCandidates(rollCandidates())}>
            Re-roll all
          </button>
          {full && (
            <button className="btn primary" onClick={() => setTab('members')}>
              View band
            </button>
          )}
        </div>
      </header>

      {feedback && <div className="toast">{feedback}</div>}

      <div className="candidate-grid">
        {candidates.map((c) => (
          <div key={c.id} className="candidate-card">
            <div className="candidate-portrait">
              <CatPortrait cat={c.cat} size={180} role={c.role} showInstrument />
            </div>
            <div className="candidate-info">
              <h3>{c.cat.name}</h3>
              <p className="muted small">{c.breed}</p>
              <p className="role-line">
                <span className="role-emoji">{ROLES[c.role].emoji}</span>
                {ROLES[c.role].label}
              </p>
            </div>
            <div className="candidate-actions">
              <button className="btn ghost" onClick={() => handlePass(c)}>
                Pass
              </button>
              <button
                className="btn primary"
                disabled={full}
                onClick={() => handleAccept(c)}
              >
                Accept
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
