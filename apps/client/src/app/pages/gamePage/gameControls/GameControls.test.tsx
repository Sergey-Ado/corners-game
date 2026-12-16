import {
  fireEvent,
  // fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import GameControls from './GameControls';
import { TypedSocket } from '@/types/general.types';

const { mockState } = vi.hoisted(() => ({
  mockState: {
    general: {
      game: {
        isOwnMove: true,
        currentMove: 3,
      },
    },
  },
}));

const mockSocket: Partial<TypedSocket> = {
  emit: vi.fn(),
};

vi.mock('react-redux', () => ({
  useSelector: (selector: (state: typeof mockState) => unknown) =>
    selector(mockState),
}));

// vi.mock('react-i18next', () => ({
//   useTranslation: () => ({
//     t: (key: string) => key,
//   }),
// }));

beforeEach(() => {
  mockState.general.game.isOwnMove = true;
  mockState.general.game.currentMove = 3;
});

describe('GameControls', () => {
  it('shows the current move and enables controls on the local player turn', () => {
    render(<GameControls socket={mockSocket as TypedSocket} />);
    expect(screen.getByText('game.panel.your-move: 3')).toBeInTheDocument();
    expect(screen.getByRole('reset-button')).toBeEnabled();
    expect(screen.getByRole('move-button')).toBeEnabled();
  });

  it('shows the opponent turn and disables controls when it is not the local turn', () => {
    mockState.general.game.isOwnMove = false;
    render(<GameControls socket={mockSocket as TypedSocket} />);
    expect(
      screen.getByText('game.panel.opponents-move: 3')
    ).toBeInTheDocument();
    expect(screen.getByRole('reset-button')).toBeDisabled();
    expect(screen.getByRole('move-button')).toBeDisabled();
  });

  it('calls socket.emit with game:ask-reset-sequence when reset button is clicked', () => {
    render(<GameControls socket={mockSocket as TypedSocket} />);

    const resetButton = screen.getByRole('reset-button');
    fireEvent.click(resetButton);

    expect(mockSocket.emit).toHaveBeenCalledWith('game:ask-reset-sequence');
  });

  it('calls socket.emit with game:ask-move-sequence when move button is clicked', () => {
    render(<GameControls socket={mockSocket as TypedSocket} />);

    const moveButton = screen.getByRole('move-button');
    fireEvent.click(moveButton);

    expect(mockSocket.emit).toHaveBeenCalledWith('game:ask-move-sequence');
  });
});
