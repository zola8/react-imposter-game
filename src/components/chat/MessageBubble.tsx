import { CornerDownRight, FileText, MessageSquare } from 'lucide-react';
import type { ChatMessage } from '../../types/game';

interface MessageBubbleProps {
  message: ChatMessage;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function MessageBubble({ message }: MessageBubbleProps) {
  if (message.kind === 'scene') {
    return (
      <div className="my-1 rounded-2xl border border-amber-200/80 bg-amber-50/90 px-4 py-3.5 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-100">
        <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
          <FileText className="h-3.5 w-3.5" />
          <span>Case Briefing</span>
        </div>
        <p className="text-sm leading-relaxed whitespace-pre-line">
          {message.content}
        </p>
      </div>
    );
  }

  if (message.kind === 'player') {
    return (
      <div className="flex flex-col items-end">
        <div className="mb-1 flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
          <CornerDownRight className="h-3 w-3" />
          <span>
            You &rarr; {message.addressee ? message.addressee : 'Everyone'}
          </span>
        </div>
        <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-rose-600 px-4 py-2.5 text-sm leading-relaxed text-white shadow-sm sm:max-w-[75%]">
          <p className="whitespace-pre-line break-words">{message.content}</p>
        </div>
      </div>
    );
  }

  const isOpening = message.kind === 'opening';

  return (
    <div className="flex items-start gap-2.5">
      <div
        aria-hidden="true"
        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
      >
        {getInitials(message.characterName)}
      </div>

      <div className="min-w-0 max-w-[85%] sm:max-w-[75%]">
        <div className="mb-1 flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
            {message.characterName}
          </span>
          {message.role && (
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              · {message.role}
            </span>
          )}
          {isOpening && (
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-200/80 px-2 py-0.5 text-[10px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <MessageSquare className="h-2.5 w-2.5" />
              Alibi
            </span>
          )}
        </div>

        <div
          className={`rounded-2xl rounded-tl-sm border px-4 py-2.5 text-sm leading-relaxed ${isOpening
              ? 'border-slate-200/90 bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200'
              : 'border-slate-200 bg-white text-slate-900 shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100'
            }`}
        >
          <p className="whitespace-pre-line break-words">{message.content}</p>
        </div>
      </div>
    </div>
  );
}
