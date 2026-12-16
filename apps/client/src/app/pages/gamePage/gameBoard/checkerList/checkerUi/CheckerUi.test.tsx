import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import CheckerUI from './CheckerUi';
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

describe('CheckerUI', () => {
  it('should rendered with white color', () => {
    render(
      <CheckerUI
        id={0}
        row={0}
        col={0}
        color="white"
        socket={mockSocket as TypedSocket}
      />
    );

    const checkerIcon = screen.getByRole('checker-icon');

    expect(checkerIcon).toBeInTheDocument();
  });

  it('should rendered with black color', () => {
    render(
      <CheckerUI
        id={0}
        row={0}
        col={0}
        color="black"
        socket={mockSocket as TypedSocket}
      />
    );

    const checkerIcon = screen.getByRole('checker-icon');

    expect(checkerIcon).toBeInTheDocument();
  });

  it('should call socket.emit if click on checker', () => {
    render(
      <CheckerUI
        id={0}
        row={0}
        col={0}
        color="white"
        socket={mockSocket as TypedSocket}
      />
    );

    const checkerUi = screen.getByRole('checker-ui');

    fireEvent.click(checkerUi);

    expect(mockSocket.emit).toHaveBeenCalledWith('game:click-cell', {
      row: 0,
      col: 0,
    });
  });

  it('should be animated if select-checker status sent', () => {
    render(
      <CheckerUI
        id={0}
        row={0}
        col={0}
        color="white"
        socket={mockSocket as TypedSocket}
      />
    );

    const checkerIcon = screen.getByRole('checker-icon');
    expect(checkerIcon).not.toHaveClass('animate-checker-pulse');

    const callback = (mockSocket.on as any).mock.calls.find(
      (call: any[]) => call[0] === 'game:send-click-status'
    )?.[1];

    expect(callback).toBeDefined();
    act(() => {
      callback({
        clickStatus: { row: 0, col: 0, status: 'select-checker', text: '' },
      });
    });

    expect(checkerIcon).toHaveClass('animate-checker-pulse');
  });

  it('should not be animated if unselect-checker status sent', () => {
    render(
      <CheckerUI
        id={0}
        row={0}
        col={0}
        color="white"
        socket={mockSocket as TypedSocket}
      />
    );

    const checkerIcon = screen.getByRole('checker-icon');

    const callback = (mockSocket.on as any).mock.calls.find(
      (call: any[]) => call[0] === 'game:send-click-status'
    )?.[1];

    expect(callback).toBeDefined();
    act(() => {
      callback({
        clickStatus: { row: 0, col: 0, status: 'unselect-checker', text: '' },
      });
    });

    expect(checkerIcon).not.toHaveClass('animate-checker-pulse');
  });

  it('should not be animated if status sent with incorrect row and col', () => {
    render(
      <CheckerUI
        id={0}
        row={0}
        col={0}
        color="white"
        socket={mockSocket as TypedSocket}
      />
    );

    const checkerIcon = screen.getByRole('checker-icon');

    const callback = (mockSocket.on as any).mock.calls.find(
      (call: any[]) => call[0] === 'game:send-click-status'
    )?.[1];

    expect(callback).toBeDefined();
    act(() => {
      callback({
        clickStatus: { row: 1, col: 1, status: 'select-checker', text: '' },
      });
    });

    expect(checkerIcon).not.toHaveClass('animate-checker-pulse');
  });

  it('should not be animated after reset sequence', () => {
    render(
      <CheckerUI
        id={0}
        row={0}
        col={0}
        color="white"
        socket={mockSocket as TypedSocket}
      />
    );

    const checkerIcon = screen.getByRole('checker-icon');

    let callback = (mockSocket.on as any).mock.calls.find(
      (call: any[]) => call[0] === 'game:send-click-status'
    )?.[1];

    act(() => {
      callback({
        clickStatus: { row: 0, col: 0, status: 'select-checker', text: '' },
      });
    });

    expect(checkerIcon).toHaveClass('animate-checker-pulse');

    callback = (mockSocket.on as any).mock.calls.find(
      (call: any[]) => call[0] === 'game:send-reset-sequence'
    )?.[1];

    act(() => {
      callback({
        sequence: [{ row: 0, col: 0 }],
      });
    });

    expect(checkerIcon).not.toHaveClass('animate-checker-pulse');
  });

  it('should be animated after reset sequence if row or col is incorrect', () => {
    render(
      <CheckerUI
        id={0}
        row={0}
        col={0}
        color="white"
        socket={mockSocket as TypedSocket}
      />
    );

    const checkerIcon = screen.getByRole('checker-icon');

    let callback = (mockSocket.on as any).mock.calls.find(
      (call: any[]) => call[0] === 'game:send-click-status'
    )?.[1];

    act(() => {
      callback({
        clickStatus: { row: 0, col: 0, status: 'select-checker', text: '' },
      });
    });

    expect(checkerIcon).toHaveClass('animate-checker-pulse');

    callback = (mockSocket.on as any).mock.calls.find(
      (call: any[]) => call[0] === 'game:send-reset-sequence'
    )?.[1];

    act(() => {
      callback({
        sequence: [{ row: 0, col: 1 }],
      });
    });

    expect(checkerIcon).toHaveClass('animate-checker-pulse');
  });

  it('should not has hover class if isOwnMove is false', () => {
    mockState.general.game.isOwnMove = false;
    render(
      <CheckerUI
        id={0}
        row={0}
        col={0}
        color="white"
        socket={mockSocket as TypedSocket}
      />
    );

    const checkerUi = screen.getByRole('checker-ui');

    expect(checkerUi).not.toHaveClass('hover:scale-80');
  });
});
