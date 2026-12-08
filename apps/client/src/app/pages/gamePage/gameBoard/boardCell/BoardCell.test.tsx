import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import BoardCell from './BoardCell';

vi.mock('react-redux', () => ({
  useSelector: () => vi.fn(),
}));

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
});
