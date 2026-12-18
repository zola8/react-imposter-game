import { Send } from 'lucide-react';
import { type KeyboardEvent, type SyntheticEvent, useState } from 'react';
import type { CharacterInfo } from '../../types/game';
import { AddresseeBar } from './AddresseeBar';

const MAX_QUESTION_LENGTH = 500;
const COUNTER_THRESHOLD = 400;

interface ChatInputProps {
  characters: CharacterInfo[];
  selectedAddressee: string | null;
  onSelectAddressee: (name: string | null) => void;
  onSendQuestion: (question: string, addressee: string | null) => void;
  disabled?: boolean;
  questionsLeft?: number;
}

export function ChatInput({
  characters,
  selectedAddressee,
  onSelectAddressee,
  onSendQuestion,
  disabled = false,
  questionsLeft,
}: ChatInputProps) {
  const [question, setQuestion] = useState('');

  const trimmed = question.trim();
  const outOfQuestions = typeof questionsLeft === 'number' && questionsLeft <= 0;
  const isLocked = disabled || outOfQuestions;
  const canSend = !isLocked && trimmed.length > 0 && trimmed.length <= MAX_QUESTION_LENGTH;

  const submit = () => {
    if (!canSend) return;
    onSendQuestion(trimmed, selectedAddressee);
    setQuestion('');
  };

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    submit();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      submit();
    }
  };

  const placeholder = outOfQuestions
    ? 'No questions remaining — make your accusation.'
    : selectedAddressee
      ? `Ask ${selectedAddressee} a question...`
      : 'Ask everyone a question...';

  return (
    <div className="border-t border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
      <div className="mx-auto max-w-3xl px-3 py-3 sm:px-4">
        <AddresseeBar
          characters={characters}
          selectedAddressee={selectedAddressee}
          onSelectAddressee={onSelectAddressee}
          disabled={isLocked}
        />

        <form onSubmit={handleSubmit} className="flex items-end gap-2">
          <div className="relative flex-1">
            <textarea
              rows={3}
              value={question}
              disabled={isLocked}
              maxLength={MAX_QUESTION_LENGTH}
              onChange={(event) => setQuestion(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              aria-label="Your question"
              className="block max-h-48 min-h-[96px] w-full resize-none rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-rose-500 dark:focus:bg-slate-900"
            />
            {question.length >= COUNTER_THRESHOLD && (
              <span
                className={`pointer-events-none absolute right-2.5 bottom-1.5 text-[10px] font-medium ${question.length >= MAX_QUESTION_LENGTH
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-slate-400 dark:text-slate-500'
                  }`}
              >
                {question.length}/{MAX_QUESTION_LENGTH}
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={!canSend}
            aria-label="Send question"
            className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white shadow-sm transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
