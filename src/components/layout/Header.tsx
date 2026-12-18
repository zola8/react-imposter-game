import { Gavel, Menu, Moon, RotateCcw, Sun } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Theme } from '../../hooks/useTheme';
import type { GamePhase } from '../../types/game';

interface HeaderProps {
  phase: GamePhase;
  theme: Theme;
  onToggleTheme: () => void;
  questionsLeft?: number;
  isBusy?: boolean;
  onOpenAccuse?: () => void;
  onReturnToLobby?: () => void;
}

export function Header({
  phase,
  theme,
  onToggleTheme,
  questionsLeft,
  isBusy = false,
  onOpenAccuse,
  onReturnToLobby,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  const isPlaying = phase === 'playing';

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-2 px-3 sm:px-4">
        {/* Brand / Title */}
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rose-600 text-white">
            <img src="favicon.png" alt="Game icon" className="rounded-lg" />
          </div>
          <span className="truncate text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-base">
            Who&apos;s the Imposter?
          </span>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {isPlaying && typeof questionsLeft === 'number' && (
            <div
              className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              title="Remaining questions"
            >
              <span className="hidden sm:inline">Questions: </span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {questionsLeft}
              </span>
            </div>
          )}

          {isPlaying && onOpenAccuse && (
            <button
              type="button"
              onClick={onOpenAccuse}
              disabled={isBusy}
              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50 sm:px-3 sm:text-sm"
            >
              <Gavel className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>Accuse</span>
            </button>
          )}

          {/* Theme Selector Button */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>

          {/* Menu Dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Open menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Menu className="h-4 w-4" />
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg dark:border-slate-700 dark:bg-slate-800"
              >
                <div className="px-2.5 py-1.5 text-xs text-slate-500 dark:text-slate-400">
                  Theme: <span className="font-medium capitalize text-slate-700 dark:text-slate-200">{theme}</span>
                </div>

                {phase !== 'lobby' && onReturnToLobby && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onReturnToLobby();
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>New Game / Lobby</span>
                  </button>
                )}

                {phase === 'lobby' && (
                  <div className="px-2.5 py-2 text-xs text-slate-500 dark:text-slate-400">
                    Choose a difficulty below to start interrogating.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
