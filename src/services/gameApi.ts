import type {
  AccuseRequest,
  AccuseResponse,
  AskRequest,
  AskResponse,
  GameStateResponse,
  StartGameRequest,
  StartGameResponse,
} from '../types/game';

const BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '');

export class ApiError extends Error {
  readonly status: number;
  readonly detail?: string;

  constructor(status: number, message: string, detail?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.detail = detail;
  }
}

function buildUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_URL}${normalizedPath}`;
}

async function requestJson<TResponse>(
  path: string,
  init: RequestInit = {},
): Promise<TResponse> {
  const headers = new Headers(init.headers);
  if (init.body !== undefined && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  let response: Response;
  try {
    response = await fetch(buildUrl(path), {
      ...init,
      headers,
    });
  } catch {
    throw new ApiError(0, 'Unable to reach the server. Check your connection.');
  }

  let payload: unknown = null;
  const contentType = response.headers.get('content-type') ?? '';
  if (contentType.includes('application/json')) {
    try {
      payload = await response.json();
    } catch {
      payload = null;
    }
  }

  if (!response.ok) {
    const record =
      payload && typeof payload === 'object'
        ? (payload as Record<string, unknown>)
        : null;
    const detail =
      typeof record?.detail === 'string'
        ? record.detail
        : typeof record?.message === 'string'
          ? record.message
          : undefined;

    throw new ApiError(
      response.status,
      detail ?? `Request failed (${response.status}).`,
      detail,
    );
  }

  return payload as TResponse;
}

export const gameApi = {
  startGame(body: StartGameRequest): Promise<StartGameResponse> {
    return requestJson<StartGameResponse>('/api/game/start', {
      method: 'POST',
      body: JSON.stringify(body),
    });
  },

  getGameState(gameId: string): Promise<GameStateResponse> {
    return requestJson<GameStateResponse>(
      `/api/game/${encodeURIComponent(gameId)}`,
      { method: 'GET' },
    );
  },

  askQuestion(gameId: string, body: AskRequest): Promise<AskResponse> {
    return requestJson<AskResponse>(
      `/api/game/${encodeURIComponent(gameId)}/ask`,
      {
        method: 'POST',
        body: JSON.stringify(body),
      },
    );
  },

  accuse(gameId: string, body: AccuseRequest): Promise<AccuseResponse> {
    return requestJson<AccuseResponse>(
      `/api/game/${encodeURIComponent(gameId)}/accuse`,
      {
        method: 'POST',
        body: JSON.stringify(body),
      },
    );
  },
};
