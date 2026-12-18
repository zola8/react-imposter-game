import { Loader2 } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { ChatMessage } from '../../types/game';
import { MessageBubble } from './MessageBubble';

interface ChatWindowProps {
  messages: ChatMessage[];
  isWaitingForReplies?: boolean;
  waitingLabel?: string;
}

export function ChatWindow({
  messages,
  isWaitingForReplies = false,
  waitingLabel = 'Suspects are responding...',
}: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, isWaitingForReplies]);

  return (
    <div
      role="log"
      aria-live="polite"
      aria-label="Interrogation chat"
      className="flex-1 overflow-y-auto px-3 py-4 sm:px-4"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-4">
        {messages.length === 0 && !isWaitingForReplies && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400">
            No messages yet. The interrogation briefing will appear here.
          </div>
        )}

        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isWaitingForReplies && (
          <div className="flex items-center gap-2 self-start rounded-2xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <Loader2 className="h-3.5 w-3.5 animate-spin text-rose-600" />
            <span>{waitingLabel}</span>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
