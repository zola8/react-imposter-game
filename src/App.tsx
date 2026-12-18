import { useState } from 'react';
import { ChatInput } from './components/chat/ChatInput';
import { ChatWindow } from './components/chat/ChatWindow';
import { Header } from './components/layout/Header';
import { AccuseModal } from './components/modals/AccuseModal';
import {
  GameOverModal,
  type GameOverResult,
} from './components/modals/GameOverModal';
import { useTheme } from './hooks/useTheme';
import type { CharacterInfo, ChatMessage, Difficulty, GamePhase } from './types/game';
import { LobbyView } from './views/LobbyView';

const SAMPLE_CHARACTERS: CharacterInfo[] = [
  {
    name: 'Elena',
    role: 'Systems Lead',
    opening_statement:
      'I was running diagnostics in Lab B from 01:50 until the lights flickered.',
  },
  {
    name: 'Marcus',
    role: 'Security',
    opening_statement:
      'Corridor cameras were offline, so I stayed by the main elevator.',
  },
  {
    name: 'Devon',
    role: 'Engineer',
    opening_statement:
      'I was asleep in the crew quarters when the alarm tripped.',
  },
  {
    name: 'Sora',
    role: 'Analyst',
    opening_statement:
      'I stayed at the terminal reviewing telemetry logs.',
  },
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'scene-1',
    kind: 'scene',
    content:
      'Power to the research bay cut out at 02:14. Four staff members were on duty, and one of them wiped the access logs.',
  },
  ...SAMPLE_CHARACTERS.map((character, index): ChatMessage => ({
    id: `opening-${index}`,
    kind: 'opening',
    characterName: character.name,
    role: character.role,
    content: character.opening_statement,
  })),
];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [phase, setPhase] = useState<GamePhase>('lobby');
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [selectedAddressee, setSelectedAddressee] = useState<string | null>(null);
  const [questionsLeft, setQuestionsLeft] = useState(10);

  const [isAccuseOpen, setIsAccuseOpen] = useState(false);
  const [gameOverResult, setGameOverResult] = useState<GameOverResult | null>(null);

  const handleStartGame = () => {
    setMessages(INITIAL_MESSAGES);
    setSelectedAddressee(null);
    setQuestionsLeft(10);
    setIsAccuseOpen(false);
    setGameOverResult(null);
    setPhase('playing');
  };

  const handleReturnToLobby = () => {
    setIsAccuseOpen(false);
    setGameOverResult(null);
    setPhase('lobby');
  };

  const handleSendQuestion = (question: string, addressee: string | null) => {
    const newMessage: ChatMessage = {
      id: `player-${Date.now()}`,
      kind: 'player',
      content: question,
      addressee,
    };
    setMessages((prev) => [...prev, newMessage]);
    setQuestionsLeft((prev) => Math.max(0, prev - 1));
  };

  const handleConfirmAccuse = (accusedName: string) => {
    // Placeholder until Step 7 connects POST /api/game/:id/accuse
    const actualImposter = 'Marcus';
    const correct = accusedName === actualImposter;

    setIsAccuseOpen(false);
    setGameOverResult({
      correct,
      accused: accusedName,
      imposter: actualImposter,
      summary:
        'Marcus claimed the corridor cameras were offline, but the maintenance log showed they were manually disabled from the security desk.',
    });
    setPhase('game_over');
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Header
        phase={phase}
        theme={theme}
        onToggleTheme={toggleTheme}
        questionsLeft={phase === 'playing' ? questionsLeft : undefined}
        onOpenAccuse={() => setIsAccuseOpen(true)}
        onReturnToLobby={handleReturnToLobby}
      />

      {phase === 'lobby' && (
        <LobbyView
          difficulty={difficulty}
          onSelectDifficulty={setDifficulty}
          onStartGame={handleStartGame}
        />
      )}

      {(phase === 'playing' || phase === 'game_over') && (
        <main className="flex h-[calc(100vh-3.5rem)] flex-col">
          <ChatWindow messages={messages} />
          <ChatInput
            characters={SAMPLE_CHARACTERS}
            selectedAddressee={selectedAddressee}
            onSelectAddressee={setSelectedAddressee}
            onSendQuestion={handleSendQuestion}
            questionsLeft={questionsLeft}
            disabled={phase === 'game_over'}
          />
        </main>
      )}

      <AccuseModal
        isOpen={isAccuseOpen}
        characters={SAMPLE_CHARACTERS}
        onClose={() => setIsAccuseOpen(false)}
        onConfirmAccuse={handleConfirmAccuse}
      />

      <GameOverModal
        isOpen={phase === 'game_over'}
        result={gameOverResult}
        onPlayAgain={handleReturnToLobby}
      />
    </div>
  );
}
