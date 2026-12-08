import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import CheckerUI from './CheckerUi';

vi.mock('react-redux', () => ({
  useSelector: () => vi.fn(),
}));

describe('CheckerUI', () => {
  it('should rendered', () => {
    render(
      <CheckerUI
        id={0}
        row={0}
        col={0}
        color="white"
        onClick={() => {}}
        select={false}
      />
    );

    const checkerIcon = screen.getByRole('checker-icon');

    expect(checkerIcon).toBeInTheDocument();
  });

  it('should call callback if click on checker', () => {
    const mockCallback = vi.fn();

    render(
      <CheckerUI
        id={0}
        row={0}
        col={0}
        color="white"
        onClick={mockCallback}
        select={false}
      />
    );

    const checkerUi = screen.getByRole('checker-ui');

    fireEvent.click(checkerUi);

    expect(mockCallback).toHaveBeenCalled();

    mockCallback.mockClear();
  });

  it('should be selected if select parameter is true', () => {
    render(
      <CheckerUI
        id={0}
        row={0}
        col={0}
        color="white"
        onClick={() => {}}
        select={true}
      />
    );

    const checkerIcon = screen.getByRole('checker-icon');

    expect(checkerIcon).toHaveClass('animate-checker-pulse');
  });
});
