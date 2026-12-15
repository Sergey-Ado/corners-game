import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import GameBoard from './GameBoard';
import { TypedSocket } from '@/types/general.types';

vi.mock('./boardCell/BoardCell', () => ({
  default: ({ row, col }: { row: number; col: number }) => (
    <div data-testid={`board-cell-${row}-${col}`}></div>
  ),
}));

const socket: Partial<TypedSocket> = {};

describe('GameBoard', () => {
  const children = <div data-testid="children"></div>;

  it('should rendered', () => {
    render(<GameBoard socket={socket as TypedSocket} children={children} />);

    expect(screen.getByTestId('board-cell-0-0')).toBeInTheDocument();
    expect(screen.getByTestId('board-cell-2-4')).toBeInTheDocument();

    expect(screen.getByTestId('children')).toBeInTheDocument();
  });
});
