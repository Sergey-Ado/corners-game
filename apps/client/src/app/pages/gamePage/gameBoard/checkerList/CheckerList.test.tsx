import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import CheckerList from './CheckerList';
import { Checker, GameConstants } from '@repo/shared/game';
import { TypedSocket } from '@/types/general.types';

vi.mock('./checkerUi/CheckerUi', () => ({
  default: ({ row, col }: { row: number; col: number }) => (
    <div data-testid={`checker-${row}-${col}`}></div>
  ),
}));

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

const mockSocket: Partial<TypedSocket> = {};

describe('CheckerList', () => {
  it('should rendered', () => {
    render(
      <CheckerList checkers={checkers} socket={mockSocket as TypedSocket} />
    );

    expect(screen.getByTestId('checker-1-1')).toBeInTheDocument();
  });
});
