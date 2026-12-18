import { Users } from 'lucide-react';
import type { CharacterInfo } from '../../types/game';

interface AddresseeBarProps {
  characters: CharacterInfo[];
  selectedAddressee: string | null;
  onSelectAddressee: (name: string | null) => void;
  disabled?: boolean;
}

export function AddresseeBar({
  characters,
  selectedAddressee,
  onSelectAddressee,
  disabled = false,
}: AddresseeBarProps) {
  const isEveryone = selectedAddressee === null;

  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <span className="mr-1 shrink-0 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        Ask:
      </span>

      <button
        type="button"
        disabled={disabled}
        aria-pressed={isEveryone}
        onClick={() => onSelectAddressee(null)}
        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${isEveryone
            ? 'border-rose-600 bg-rose-600 text-white'
            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
          } disabled:cursor-not-allowed disabled:opacity-50`}
      >
        <Users className="h-3 w-3" />
        <span>Everyone</span>
      </button>

      {characters.map((character) => {
        const selected = selectedAddressee === character.name;
        return (
          <button
            key={character.name}
            type="button"
            disabled={disabled}
            aria-pressed={selected}
            onClick={() =>
              onSelectAddressee(selected ? null : character.name)
            }
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${selected
                ? 'border-rose-600 bg-rose-600 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              } disabled:cursor-not-allowed disabled:opacity-50`}
          >
            <span>{character.name}</span>
          </button>
        );
      })}
    </div>
  );
}
