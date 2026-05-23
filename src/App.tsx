import { useGameStore } from './store/gameStore';
import { TabBar } from './components/TabBar';
import { CharacterCreator } from './components/CharacterCreator';
import { CharacterScreen } from './components/CharacterScreen';
import { FindMembersScreen } from './components/FindMembersScreen';
import { CurrentMembersScreen } from './components/CurrentMembersScreen';
import { PerformScreen } from './components/PerformScreen';

export default function App() {
  const player = useGameStore((s) => s.player);
  const tab = useGameStore((s) => s.tab);
  const resetAll = useGameStore((s) => s.resetAll);

  if (!player) {
    return <CharacterCreator />;
  }

  return (
    <div className="app">
      <div className="app-shell">
        <header className="app-header">
          <div className="brand">
            <span className="brand-mark">🎶</span>
            <span className="brand-name">Build a Band</span>
          </div>
          <button
            className="btn ghost small"
            onClick={() => {
              if (confirm('Start over? You will lose your cat and band.')) {
                resetAll();
              }
            }}
          >
            New game
          </button>
        </header>

        <main className="screen-host">
          {tab === 'character' && <CharacterScreen />}
          {tab === 'find' && <FindMembersScreen />}
          {tab === 'members' && <CurrentMembersScreen />}
          {tab === 'perform' && <PerformScreen />}
        </main>

        <TabBar />
      </div>
    </div>
  );
}
