import { Play, ShieldAlert, Sparkles } from 'lucide-react';
import type { Difficulty } from '../types/game';

interface LobbyViewProps {
  difficulty: Difficulty;
  onSelectDifficulty: (difficulty: Difficulty) => void;
  onStartGame: () => void;
  isStarting?: boolean;
  error?: string | null;
}

const DIFFICULTY_OPTIONS: {
  value: Difficulty;
  label: string;
  summary: string;
}[] = [
    {
      value: 'novice',
      label: 'Novice',
      summary: 'More questions to work with and clearer slips in stories.',
    },
    {
      value: 'normal',
      label: 'Normal',
      summary: 'Balanced questioning budget and steadier alibis.',
    },
    {
      value: 'expert',
      label: 'Expert',
      summary: 'Tighter question budget and sharper deception.',
    },
  ];

export function LobbyView({
  difficulty,
  onSelectDifficulty,
  onStartGame,
  isStarting = false,
  error = null,
}: LobbyViewProps) {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-3.5rem)] w-full max-w-3xl flex-col justify-center px-4 py-8 sm:px-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        {/* Intro Badge & Title */}
        <div className="mb-6">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-medium text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300">
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>4 AI Suspects · 1 Secret Imposter</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Interrogate the Room. Catch the Imposter.
          </h1>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            You&apos;re in a room with four AI characters. One of them is lying to
            cover their tracks. Question an individual suspect or ask everyone at
            once—then accuse who you think is behind it before your questions run out.
          </p>
        </div>

        {/* Difficulty Selector */}
        <div className="mb-6">
          <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Select Difficulty</span>
          </div>

          <div
            role="radiogroup"
            aria-label="Difficulty level"
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
          >
            {DIFFICULTY_OPTIONS.map((option) => {
              const selected = difficulty === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  disabled={isStarting}
                  onClick={() => onSelectDifficulty(option.value)}
                  className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition ${selected
                      ? 'border-rose-600 bg-rose-50/80 ring-1 ring-rose-600 dark:border-rose-500 dark:bg-rose-950/35 dark:ring-rose-500'
                      : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-slate-100/70 dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60'
                    } disabled:cursor-not-allowed disabled:opacity-60`}
                >
                  <span
                    className={`text-sm font-semibold ${selected
                        ? 'text-rose-700 dark:text-rose-300'
                        : 'text-slate-900 dark:text-slate-100'
                      }`}
                  >
                    {option.label}
                  </span>
                  <span className="mt-1 text-xs leading-snug text-slate-600 dark:text-slate-400">
                    {option.summary}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Error Feedback */}
        {error && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
          >
            {error}
          </div>
        )}

        {/* Start Action */}
        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Tip: Leave no target selected to ask the whole room at once.
          </p>

          <button
            type="button"
            onClick={onStartGame}
            disabled={isStarting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>{isStarting ? 'Starting Game...' : 'Start Game'}</span>
          </button>
        </div>
      </section>
    </main>
  );
}
