import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import GamePage from './GamePage';

describe('GamePage', () => {
  it('renders an 8 by 8 board with alternating square colors', () => {
    render(<GamePage />);

    const squares = screen.getAllByRole('gridcell');

    expect(
      screen.getByRole('grid', { name: 'Chess board' })
    ).toBeInTheDocument();
    expect(squares).toHaveLength(64);
    expect(squares[0]).toHaveAccessibleName('light square, row 1, column 1');
    expect(squares[1]).toHaveAccessibleName('dark square, row 1, column 2');
    expect(squares[8]).toHaveAccessibleName('dark square, row 2, column 1');
  });
});
