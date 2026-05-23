import { useGameStore, type TabId, MAX_MEMBERS } from '../store/gameStore';

interface TabDef {
  id: TabId;
  label: string;
  icon: string;
}

const TABS: TabDef[] = [
  { id: 'character', label: 'Character', icon: '😺' },
  { id: 'find', label: 'Find Member', icon: '🔍' },
  { id: 'members', label: 'Members', icon: '🐾' },
  { id: 'perform', label: 'Perform', icon: '🎵' },
];

export function TabBar() {
  const tab = useGameStore((s) => s.tab);
  const setTab = useGameStore((s) => s.setTab);
  const memberCount = useGameStore((s) => s.members.length);

  return (
    <nav className="tabbar" aria-label="Main navigation">
      {TABS.map((t) => {
        const isActive = tab === t.id;
        const badge =
          t.id === 'members' && memberCount > 0
            ? `${memberCount}/${MAX_MEMBERS}`
            : null;
        return (
          <button
            key={t.id}
            className={`tab ${isActive ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
            aria-current={isActive ? 'page' : undefined}
          >
            <span className="tab-icon" aria-hidden>
              {t.icon}
            </span>
            <span className="tab-label">{t.label}</span>
            {badge && <span className="tab-badge">{badge}</span>}
          </button>
        );
      })}
    </nav>
  );
}
