export type Difficulty = 'novice' | 'normal' | 'expert';

export type GamePhase = 'lobby' | 'playing' | 'game_over';

export interface CharacterInfo {
  name: string;
  role: string;
  opening_statement: string;
}

export interface GameConfig {
  difficulty: Difficulty;
}

export interface StartGameRequest {
  config: GameConfig;
}

export interface StartGameResponse {
  game_id: string;
  scene: string;
  characters: CharacterInfo[];
  questions_budget: number;
}

export interface OpeningStatementEntry {
  type: 'opening_statement';
  character: string;
  statement: string;
}

export interface QuestionTurnEntry {
  type: 'question';
  question: string;
  addressee: string | null;
  replies: Record<string, string>;
}

export type HistoryEntry = OpeningStatementEntry | QuestionTurnEntry;

export interface GameStateResponse {
  game_id: string;
  phase: string;
  questions_left: number;
  player_names: string[];
  conversation_history: HistoryEntry[];
}

export interface AskRequest {
  question: string;
  addressee: string | null;
}

export interface AskResponse {
  questions_left: number;
  replies: Record<string, string>;
}

export interface AccuseRequest {
  accused: string;
}

export interface AccuseResponse {
  correct: boolean;
  imposter: string;
  explanation: string;
}


export type ChatMessage =
  | {
    id: string;
    kind: 'scene';
    content: string;
  }
  | {
    id: string;
    kind: 'opening';
    characterName: string;
    role?: string;
    content: string;
  }
  | {
    id: string;
    kind: 'player';
    content: string;
    addressee: string | null;
  }
  | {
    id: string;
    kind: 'reply';
    characterName: string;
    role?: string;
    content: string;
  };
