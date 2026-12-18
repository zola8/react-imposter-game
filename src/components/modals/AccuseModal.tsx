import { AlertTriangle, Gavel, X } from 'lucide-react';
import { useState } from 'react';
import type { CharacterInfo } from '../../types/game';

interface AccuseModalProps {
  isOpen: boolean;
  characters: CharacterInfo[];
  onClose: () => void;
  onConfirmAccuse: (accusedName: string) => void;
  isSubmitting?: boolean;
}

export function AccuseModal({
  isOpen,
  characters,
  onClose,
  onConfirmAccuse,
  isSubmitting = false,
}: AccuseModalProps) {
  const [selectedName, setSelectedName] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (!selectedName || isSubmitting) return;
    onConfirmAccuse(selectedName);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="accuse-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        {/* Header */}
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400">
              <Gavel className="h-5 w-5" />
            </div>
            <div>
              <h2
                id="accuse-modal-title"
                className="text-base font-semibold text-slate-900 dark:text-white"
              >
                Make Your Accusation
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Choose wisely — this ends the interrogation.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Suspect Selection */}
        <div
          role="radiogroup"
          aria-label="Select suspect to accuse"
          className="mb-5 flex flex-col gap-2"
        >
          {characters.map((character) => {
            const selected = selectedName === character.name;
            return (
              <button
                key={character.name}
                type="button"
                role="radio"
                aria-checked={selected}
                disabled={isSubmitting}
                onClick={() => setSelectedName(character.name)}
                className={`flex items-center justify-between rounded-xl border px-3.5 py-3 text-left transition ${selected
                    ? 'border-rose-600 bg-rose-50/80 ring-1 ring-rose-600 dark:border-rose-500 dark:bg-rose-950/35 dark:ring-rose-500'
                    : 'border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-slate-100/70 dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60'
                  } disabled:cursor-not-allowed disabled:opacity-60`}
              >
                <div>
                  <div
                    className={`text-sm font-semibold ${selected
                        ? 'text-rose-700 dark:text-rose-300'
                        : 'text-slate-900 dark:text-slate-100'
                      }`}
                  >
                    {character.name}
                  </div>
                  {character.role && (
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {character.role}
                    </div>
                  )}
                </div>

                <span
                  className={`h-4 w-4 rounded-full border-2 transition ${selected
                      ? 'border-rose-600 bg-rose-600 dark:border-rose-500 dark:bg-rose-500'
                      : 'border-slate-300 dark:border-slate-600'
                    }`}
                />
              </button>
            );
          })}
        </div>

        {/* Warning Notice */}
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-amber-200/80 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-300">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          <span>Once submitted, your accusation cannot be undone.</span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={!selectedName || isSubmitting}
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Gavel className="h-4 w-4" />
            <span>{isSubmitting ? 'Accusing...' : 'Confirm Accusation'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
