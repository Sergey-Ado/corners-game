import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import BoardCell from './BoardCell';
import { TypedSocket } from '@/types/general.types';
import { GameConstants } from '@repo/shared/game';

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

afterEach(() => {
  vi.useRealTimers();
});

describe('BoardCell', () => {
  it('should rendered with light color', () => {
    render(<BoardCell row={0} col={0} socket={mockSocket as TypedSocket} />);

    const boardCell = screen.getByRole('gridcell');

    expect(boardCell).toBeInTheDocument();
    expect(boardCell).toHaveClass('bg-chess-cell-light');
  });

  it('should rendered with dark color', () => {
    render(<BoardCell row={1} col={0} socket={mockSocket as TypedSocket} />);

    const boardCell = screen.getByRole('gridcell');

    expect(boardCell).toBeInTheDocument();
    expect(boardCell).toHaveClass('bg-chess-cell-dark');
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

  it('should has background with #FF0000 value if click is incorrect', () => {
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

  it('should not has background with #FF0000 value after GameConstants.ALERT_DELAY', () => {
    vi.useFakeTimers();
    render(<BoardCell row={0} col={0} socket={mockSocket as TypedSocket} />);

    const callback = (mockSocket.on as any).mock.calls.find(
      (call: any[]) => call[0] === 'game:send-click-status'
    )?.[1];

    expect(callback).toBeDefined();
    act(() => {
      callback({
        clickStatus: { row: 0, col: 0, status: 'alert', text: '' },
      });
      vi.advanceTimersByTime(GameConstants.ALERT_DELAY);
    });

    const boardCell = screen.getByRole('gridcell');
    const styles = getComputedStyle(boardCell);

    expect(styles.background).not.toBe('rgb(255, 0, 0)');
  });

  it('should not has background with #FF0000 value if row or col is incorrect', () => {
    render(<BoardCell row={0} col={0} socket={mockSocket as TypedSocket} />);

    const callback = (mockSocket.on as any).mock.calls.find(
      (call: any[]) => call[0] === 'game:send-click-status'
    )?.[1];

    expect(callback).toBeDefined();
    act(() => {
      callback({
        clickStatus: { row: 1, col: 1, status: 'alert', text: '' },
      });
    });

    const boardCell = screen.getByRole('gridcell');
    const styles = getComputedStyle(boardCell);

    expect(styles.background).not.toBe('rgb(255, 0, 0)');
  });

  it('should have text if status is not alert', () => {
    render(<BoardCell row={0} col={0} socket={mockSocket as TypedSocket} />);

    const callback = (mockSocket.on as any).mock.calls.find(
      (call: any[]) => call[0] === 'game:send-click-status'
    )?.[1];

    expect(callback).toBeDefined();
    act(() => {
      callback({
        clickStatus: { row: 0, col: 0, status: 'select-cell', text: '1' },
      });
    });

    const boardCell = screen.getByRole('gridcell');
    const styles = getComputedStyle(boardCell);

    expect(styles.background).not.toBe('rgb(255, 0, 0)');
    expect(boardCell).toHaveTextContent('1');
  });

  it('should not have text after reset sequence', () => {
    render(<BoardCell row={0} col={0} socket={mockSocket as TypedSocket} />);

    let callback = (mockSocket.on as any).mock.calls.find(
      (call: any[]) => call[0] === 'game:send-click-status'
    )?.[1];

    act(() => {
      callback({
        clickStatus: { row: 0, col: 0, status: 'select-cell', text: '1' },
      });
    });

    const boardCell = screen.getByRole('gridcell');

    expect(boardCell).toHaveTextContent('1');

    callback = (mockSocket.on as any).mock.calls.find(
      (call: any[]) => call[0] === 'game:send-reset-sequence'
    )?.[1];

    act(() => {
      callback({
        sequence: [{ row: 0, col: 0 }],
      });
    });

    expect(boardCell).toHaveTextContent('');
  });

  it('should have text after reset sequence if cell is not in sequence', () => {
    render(<BoardCell row={0} col={0} socket={mockSocket as TypedSocket} />);

    let callback = (mockSocket.on as any).mock.calls.find(
      (call: any[]) => call[0] === 'game:send-click-status'
    )?.[1];

    act(() => {
      callback({
        clickStatus: { row: 0, col: 0, status: 'select-cell', text: '1' },
      });
    });

    const boardCell = screen.getByRole('gridcell');

    expect(boardCell).toHaveTextContent('1');

    callback = (mockSocket.on as any).mock.calls.find(
      (call: any[]) => call[0] === 'game:send-reset-sequence'
    )?.[1];

    act(() => {
      callback({
        sequence: [{ row: 0, col: 1 }],
      });
    });

    expect(boardCell).toHaveTextContent('1');
  });

  it('should not has chess-square class if isOwnMove is false', () => {
    mockState.general.game.isOwnMove = false;
    render(<BoardCell row={0} col={0} socket={mockSocket as TypedSocket} />);

    const boardCell = screen.getByRole('gridcell');

    expect(boardCell).not.toHaveClass('chess-square');
  });
});
