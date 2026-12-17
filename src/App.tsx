import { useState } from 'react';
import { Header } from './components/layout/Header';
import { useTheme } from './hooks/useTheme';
import type { Difficulty, GamePhase } from './types/game';
import { LobbyView } from './views/LobbyView';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [phase, setPhase] = useState<GamePhase>('lobby');
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');

  const handleStartGame = () => {
    // Placeholder until we build the chat view & connect /api/game/start
    setPhase('playing');
  };

  const handleReturnToLobby = () => {
    setPhase('lobby');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Header
        phase={phase}
        theme={theme}
        onToggleTheme={toggleTheme}
        questionsLeft={phase === 'playing' ? 10 : undefined}
        onOpenAccuse={() => alert('Accuse modal coming in a later step')}
        onReturnToLobby={handleReturnToLobby}
      />

      {phase === 'lobby' && (
        <LobbyView
          difficulty={difficulty}
          onSelectDifficulty={setDifficulty}
          onStartGame={handleStartGame}
        />
      )}

      {phase === 'playing' && (
        <main className="mx-auto flex min-h-[calc(100vh-3.5rem)] w-full max-w-3xl flex-col items-center justify-center px-4 text-center">
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 dark:border-slate-700 dark:bg-slate-900">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Game started on <span className="capitalize font-semibold">{difficulty}</span> difficulty.
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Notice the header now shows Questions Left, Accuse, and &quot;New Game / Lobby&quot; in the menu.
            </p>
          </div>
        </main>
      )}
    </div>
  );
}
