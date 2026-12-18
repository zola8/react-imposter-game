import { useState } from 'react';
import { ChatWindow } from './components/chat/ChatWindow';
import { Header } from './components/layout/Header';
import { useTheme } from './hooks/useTheme';
import type { ChatMessage, Difficulty, GamePhase } from './types/game';
import { LobbyView } from './views/LobbyView';

const SAMPLE_MESSAGES: ChatMessage[] = [
  {
    id: 'scene-1',
    kind: 'scene',
    content:
      'Power to the research bay cut out at 02:14. Four staff members were on duty, and one of them wiped the access logs.',
  },
  {
    id: 'opening-1',
    kind: 'opening',
    characterName: 'Elena',
    role: 'Systems Lead',
    content: 'I was running diagnostics in Lab B from 01:50 until the lights flickered.',
  },
  {
    id: 'opening-2',
    kind: 'opening',
    characterName: 'Marcus',
    role: 'Security',
    content: 'Corridor cameras were offline, so I stayed by the main elevator.',
  },
  {
    id: 'player-1',
    kind: 'player',
    addressee: 'Elena',
    content: 'Did anyone else see you in Lab B?',
  },
  {
    id: 'reply-1',
    kind: 'reply',
    characterName: 'Elena',
    role: 'Systems Lead',
    content: 'No, everyone else was already in the briefing room.',
  },
];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [phase, setPhase] = useState<GamePhase>('lobby');
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');

  const handleStartGame = () => {
    setPhase('playing');
  };

  const handleReturnToLobby = () => {
    setPhase('lobby');
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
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
        <main className="flex h-[calc(100vh-3.5rem)] flex-col">
          <ChatWindow messages={SAMPLE_MESSAGES} />
        </main>
      )}
    </div>
  );
}
