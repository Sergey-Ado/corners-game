import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import BoardCell from './BoardCell';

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
}));

beforeEach(() => {
  mockState.general.game.isOwnMove = true;
});

describe('BoardCell', () => {
  it('should rendered', () => {
    render(
      <BoardCell row={0} col={0} onClick={() => {}} text="" isAlert={false} />
    );

    const boardCell = screen.getByRole('gridcell');

    expect(boardCell).toBeInTheDocument();
  });

  it('should call callback if click on board cell', () => {
    const mockCallback = vi.fn();

    render(
      <BoardCell
        row={0}
        col={0}
        onClick={mockCallback}
        text=""
        isAlert={false}
      />
    );

    const boardCell = screen.getByRole('gridcell');
    fireEvent.click(boardCell);

    expect(mockCallback).toHaveBeenCalled();

    mockCallback.mockClear();
  });

  it('should have background with #FF0000 value if isAlert is true', () => {
    render(
      <BoardCell row={0} col={0} onClick={() => {}} isAlert={true} text="" />
    );

    const boardCell = screen.getByRole('gridcell');
    const styles = getComputedStyle(boardCell);

    expect(styles.background).toBe('rgb(255, 0, 0)');
  });

  it('should not has chess-square class if isOwnMove is false', () => {
    mockState.general.game.isOwnMove = false;
    render(
      <BoardCell row={0} col={0} onClick={() => {}} text="" isAlert={false} />
    );

    const boardCell = screen.getByRole('gridcell');

    expect(boardCell).not.toHaveClass('chess-square');
  });
});
