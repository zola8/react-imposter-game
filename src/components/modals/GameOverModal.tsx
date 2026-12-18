import { CheckCircle2, MessageSquareText, RotateCcw, X, XCircle } from 'lucide-react';

export interface GameOverResult {
  correct: boolean;
  accused: string;
  imposter: string;
  summary?: string;
}

interface GameOverModalProps {
  isOpen: boolean;
  result: GameOverResult | null;
  onReturnToConversation: () => void;
  onPlayAgain: () => void;
}

export function GameOverModal({
  isOpen,
  result,
  onReturnToConversation,
  onPlayAgain,
}: GameOverModalProps) {
  if (!isOpen || !result) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gameover-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={onReturnToConversation}
          aria-label="Return to conversation"
          className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Status Icon */}
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl">
          {result.correct ? (
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
              <CheckCircle2 className="h-8 w-8" />
            </div>
          ) : (
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400">
              <XCircle className="h-8 w-8" />
            </div>
          )}
        </div>

        <h2
          id="gameover-modal-title"
          className="text-xl font-bold tracking-tight text-slate-900 dark:text-white"
        >
          {result.correct ? 'Case Solved!' : 'Wrong Suspect!'}
        </h2>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          {result.correct ? (
            <>
              You correctly identified{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                {result.imposter}
              </span>{' '}
              as the imposter.
            </>
          ) : (
            <>
              You accused{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                {result.accused}
              </span>
              , but the real imposter was{' '}
              <span className="font-semibold text-rose-600 dark:text-rose-400">
                {result.imposter}
              </span>
              .
            </>
          )}
        </p>

        {result.summary && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
            {result.summary}
          </div>
        )}

        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={onReturnToConversation}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <MessageSquareText className="h-4 w-4" />
            <span>Return to Conversation</span>
          </button>

          <button
            type="button"
            onClick={onPlayAgain}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Play Again</span>
          </button>
        </div>
      </div>
    </div>
  );
}
