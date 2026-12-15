import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import BoardCell from './BoardCell';
import { TypedSocket } from '@/types/general.types';

const { mockState } = vi.hoisted(() => ({
  mockState: {
    general: {
      game: {
        isOwnMove: true,
      },
    },
  },
}));

const mockSocket: Partial<TypedSocket> = {
  on: vi.fn(),
  off: vi.fn(),
  emit: vi.fn(),
};

vi.mock('react-redux', () => ({
  useSelector: (selector: (state: typeof mockState) => unknown) =>
    selector(mockState),
}));

beforeEach(() => {
  mockState.general.game.isOwnMove = true;
});

describe('BoardCell', () => {
  it('should rendered', () => {
    render(<BoardCell row={0} col={0} socket={mockSocket as TypedSocket} />);

    const boardCell = screen.getByRole('gridcell');

    expect(boardCell).toBeInTheDocument();
  });

  it('should call socket.emit if click on board cell', () => {
    render(<BoardCell row={0} col={0} socket={mockSocket as TypedSocket} />);

    const boardCell = screen.getByRole('gridcell');
    fireEvent.click(boardCell);

    expect(mockSocket.emit).toHaveBeenCalledWith('game:click-cell', {
      row: 0,
      col: 0,
    });
  });

  it('should have background with #FF0000 value if click is incorrect', () => {
    render(<BoardCell row={0} col={0} socket={mockSocket as TypedSocket} />);

    const callback = (mockSocket.on as any).mock.calls.find(
      (call: any[]) => call[0] === 'game:send-click-status'
    )?.[1];

    expect(callback).toBeDefined();
    act(() => {
      callback({
        clickStatus: { row: 0, col: 0, status: 'alert', text: '' },
      });
    });

    const boardCell = screen.getByRole('gridcell');
    const styles = getComputedStyle(boardCell);

    expect(styles.background).toBe('rgb(255, 0, 0)');
  });

  it('should not has chess-square class if isOwnMove is false', () => {
    mockState.general.game.isOwnMove = false;
    render(<BoardCell row={0} col={0} socket={mockSocket as TypedSocket} />);

    const boardCell = screen.getByRole('gridcell');

    expect(boardCell).not.toHaveClass('chess-square');
  });
});
