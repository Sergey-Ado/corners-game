import {
  // act, fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import GamePage from './GamePage';
// import CheckingClicksOnBoard from '@/utils/checkingClicksOnBoard';
import { Checker, GameConstants, GameState } from '@repo/shared/game';
import { TypedSocket } from '@/types/general.types';

const checkers: Checker[] = Array.from(
  { length: GameConstants.CHECKER_COUNT },
  (_, index) => {
    const row = Math.floor(index / 4) + (index < 12 ? 0 : 2);
    const col = (index % 4) + (index < 12 ? 0 : 4);

    return {
      id: index,
      row,
      col,
      color: index < 12 ? 'black' : 'white',
    };
  }
);

const gameState: GameState = {
  checkers: checkers,
  playerColor: 'white',
  currentMove: 1,
  currentPlayer: { id: 'userId', username: 'User1' },
};

const { mockLoaderData } = vi.hoisted(() => {
  return { mockLoaderData: vi.fn() };
});

vi.mock('react-router', () => ({
  useLoaderData: mockLoaderData,
}));

const { mockState } = vi.hoisted(() => ({
  mockState: {
    general: {
      game: {
        isOwnMove: true,
      },
    },
  },
}));

vi.mock('react-redux', () => ({
  useSelector: (selector: (state: typeof mockState) => unknown) =>
    selector(mockState),
  useDispatch: () => vi.fn(),
}));

const mockSocket: Partial<TypedSocket> = {
  on: vi.fn(),
  off: vi.fn(),
};

beforeEach(() => {
  mockState.general.game.isOwnMove = true;
  mockLoaderData.mockReturnValue({ gameState, socket: mockSocket });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe('GamePage', () => {
  it('should rendered with GameControls, GameBoard and 24 Checkers', () => {
    render(<GamePage />);

    const gameControls = screen.getByRole('game-controls');
    const gameBoard = screen.getByRole('grid');
    const checkerUis = screen.getAllByRole('checker-ui');

    expect(gameControls).toBeInTheDocument();
    expect(gameBoard).toBeInTheDocument();
    expect(checkerUis).toHaveLength(24);
  });
});
