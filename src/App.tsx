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
import { ApiError, gameApi } from './services/gameApi';
import type {
  CharacterInfo,
  ChatMessage,
  Difficulty,
  GamePhase,
} from './types/game';
import { LobbyView } from './views/LobbyView';

function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiError) return error.message;
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}

function buildOpeningMessages(
  scene: string,
  characters: CharacterInfo[],
): ChatMessage[] {
  return [
    {
      id: 'scene-briefing',
      kind: 'scene',
      content: scene,
    },
    ...characters.map(
      (character, index): ChatMessage => ({
        id: `opening-${character.name}-${index}`,
        kind: 'opening',
        characterName: character.name,
        role: character.role,
        content: character.opening_statement,
      }),
    ),
  ];
}

export default function App() {
  const { theme, toggleTheme } = useTheme();

  const [phase, setPhase] = useState<GamePhase>('lobby');
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');

  const [gameId, setGameId] = useState<string | null>(null);
  const [characters, setCharacters] = useState<CharacterInfo[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [selectedAddressee, setSelectedAddressee] = useState<string | null>(null);
  const [questionsLeft, setQuestionsLeft] = useState(0);

  const [isStarting, setIsStarting] = useState(false);
  const [isAsking, setIsAsking] = useState(false);
  const [isAccusing, setIsAccusing] = useState(false);

  const [lobbyError, setLobbyError] = useState<string | null>(null);
  const [chatError, setChatError] = useState<string | null>(null);
  const [, setAccuseError] = useState<string | null>(null);

  const [isAccuseOpen, setIsAccuseOpen] = useState(false);
  const [gameOverResult, setGameOverResult] = useState<GameOverResult | null>(null);
  const [isGameOverOpen, setIsGameOverOpen] = useState(false);

  const handleStartGame = async () => {
    setIsStarting(true);
    setLobbyError(null);
    setChatError(null);
    setAccuseError(null);
    setIsGameOverOpen(false)

    try {
      const started = await gameApi.startGame({
        config: { difficulty },
      });
      setGameId(started.game_id);
      setCharacters(started.characters);
      setMessages(buildOpeningMessages(started.scene, started.characters));
      setSelectedAddressee(null);
      setQuestionsLeft(started.questions_budget);
      setGameOverResult(null);
      setIsAccuseOpen(false);
      setPhase('playing');
    } catch (error) {
      setLobbyError(getErrorMessage(error, 'Failed to start game.'));
    } finally {
      setIsStarting(false);
    }
  };

  const handleReturnToLobby = () => {
    setIsAccuseOpen(false);
    setGameOverResult(null);
    setChatError(null);
    setAccuseError(null);
    setGameId(null);
    setPhase('lobby');
    setIsGameOverOpen(false)
  };

  const handleSendQuestion = async (
    question: string,
    addressee: string | null,
  ) => {
    if (!gameId || isAsking) return;

    const playerMsg: ChatMessage = {
      id: `player-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      kind: 'player',
      content: question,
      addressee,
    };

    setMessages((prev) => [...prev, playerMsg]);
    setChatError(null);
    setIsAsking(true);

    try {
      const response = await gameApi.askQuestion(gameId, {
        question,
        addressee,
      });

      const roleByName = new Map(
        characters.map((c) => [c.name, c.role]),
      );

      const replyMessages: ChatMessage[] = Object.entries(response.replies).map(
        ([characterName, content], index) => ({
          id: `reply-${Date.now()}-${index}`,
          kind: 'reply',
          characterName,
          role: roleByName.get(characterName),
          content,
        }),
      );

      setMessages((prev) => [...prev, ...replyMessages]);
      setQuestionsLeft(response.questions_left);

      if (response.questions_left <= 0) {
        const state = await gameApi.getGameState(gameId).catch(() => null);
        setGameOverResult({
          correct: false,
          accused: '',
          imposter: 'Unknown',
          summary:
            state?.phase === 'game_over'
              ? 'You ran out of questions before making a final accusation.'
              : 'No questions remaining — make your accusation or end the case.',
        });
        setPhase('game_over');
      }
    } catch (error) {
      setChatError(getErrorMessage(error, 'Failed to send question.'));
    } finally {
      setIsAsking(false);
    }
  };

  const handleConfirmAccuse = async (accusedName: string) => {
    if (!gameId || isAccusing) return;

    setIsAccusing(true);
    setAccuseError(null);

    try {
      const verdict = await gameApi.accuse(gameId, { accused: accusedName });
      setIsAccuseOpen(false);
      setGameOverResult({
        correct: verdict.correct,
        accused: accusedName,
        imposter: verdict.imposter,
        summary: verdict.explanation,
      });
      setPhase('game_over');
      setIsGameOverOpen(true);
    } catch (error) {
      setAccuseError(getErrorMessage(error, 'Failed to submit accusation.'));
    } finally {
      setIsAccusing(false);
    }
  };

  const isBusy = isAsking || isAccusing;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Header
        phase={phase}
        theme={theme}
        onToggleTheme={toggleTheme}
        questionsLeft={phase === 'playing' ? questionsLeft : undefined}
        isBusy={isBusy}
        onOpenAccuse={() => {
          setAccuseError(null);
          setIsAccuseOpen(true);
        }}
        onReturnToLobby={handleReturnToLobby}
      />

      {phase === 'lobby' && (
        <LobbyView
          difficulty={difficulty}
          onSelectDifficulty={setDifficulty}
          onStartGame={handleStartGame}
          isStarting={isStarting}
          error={lobbyError}
        />
      )}

      {(phase === 'playing' || phase === 'game_over') && (
        <main className="flex h-[calc(100vh-3.5rem)] flex-col">
          <ChatWindow
            messages={messages}
            isWaitingForReplies={isAsking}
            waitingLabel={
              selectedAddressee
                ? `${selectedAddressee} is responding...`
                : 'Suspects are responding...'
            }
          />

          {chatError && (
            <div className="mx-auto w-full max-w-3xl px-3 pb-2 sm:px-4">
              <div
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
              >
                {chatError}
              </div>
            </div>
          )}

          <ChatInput
            characters={characters}
            selectedAddressee={selectedAddressee}
            onSelectAddressee={setSelectedAddressee}
            onSendQuestion={handleSendQuestion}
            questionsLeft={questionsLeft}
            disabled={phase === 'game_over' || isBusy}
          />
        </main>
      )}

      <AccuseModal
        isOpen={isAccuseOpen}
        characters={characters}
        onClose={() => setIsAccuseOpen(false)}
        onConfirmAccuse={handleConfirmAccuse}
        isSubmitting={isAccusing}
      />

      <GameOverModal
        isOpen={phase === 'game_over' && isGameOverOpen}
        result={gameOverResult}
        onReturnToConversation={() => setIsGameOverOpen(false)}
        onPlayAgain={handleReturnToLobby}
      />
    </div>
  );
}
