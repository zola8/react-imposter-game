import { useState } from 'react';
import { ChatInput } from './components/chat/ChatInput';
import { ChatWindow } from './components/chat/ChatWindow';
import { Header } from './components/layout/Header';
import { useTheme } from './hooks/useTheme';
import type { CharacterInfo, ChatMessage, Difficulty, GamePhase } from './types/game';
import { LobbyView } from './views/LobbyView';

const SAMPLE_CHARACTERS: CharacterInfo[] = [
  {
    name: 'Elena',
    role: 'Systems Lead',
    opening_statement: 'I was running diagnostics in Lab B from 01:50 until the lights flickered.',
  },
  {
    name: 'Marcus',
    role: 'Security',
    opening_statement: 'Corridor cameras were offline, so I stayed by the main elevator.',
  },
  {
    name: 'Devon',
    role: 'Engineer',
    opening_statement: 'I was asleep in the crew quarters when the alarm tripped.',
  },
  {
    name: 'Sora',
    role: 'Analyst',
    opening_statement: 'I stayed at the terminal reviewing telemetry logs.',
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

  const handleStartGame = () => {
    setMessages(INITIAL_MESSAGES);
    setSelectedAddressee(null);
    setQuestionsLeft(10);
    setPhase('playing');
  };

  const handleReturnToLobby = () => {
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

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Header
        phase={phase}
        theme={theme}
        onToggleTheme={toggleTheme}
        questionsLeft={phase === 'playing' ? questionsLeft : undefined}
        onOpenAccuse={() => alert('Accuse modal coming in Step 6')}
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
          <ChatWindow messages={messages} />
          <ChatInput
            characters={SAMPLE_CHARACTERS}
            selectedAddressee={selectedAddressee}
            onSelectAddressee={setSelectedAddressee}
            onSendQuestion={handleSendQuestion}
            questionsLeft={questionsLeft}
          />
        </main>
      )}
    </div>
  );
}
