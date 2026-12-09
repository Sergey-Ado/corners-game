import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import CheckerUI from './CheckerUi';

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

  it('should not has hover class if isOwnMove is false', () => {
    mockState.general.game.isOwnMove = false;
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

    const checkerUi = screen.getByRole('checker-ui');

    expect(checkerUi).not.toHaveClass('hover:scale-80');
  });
});
