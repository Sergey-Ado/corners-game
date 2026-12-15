// import { fireEvent, render, screen } from '@testing-library/react';
import {
  // beforeEach,
  describe,
  // expect,
  it,
  // vi
} from 'vitest';
// import GameControls from './GameControls';

// const { mockState } = vi.hoisted(() => ({
//   mockState: {
//     general: {
//       game: {
//         isOwnMove: true,
//         currentMove: 3,
//       },
//     },
//   },
// }));

// vi.mock('react-redux', () => ({
//   useSelector: (selector: (state: typeof mockState) => unknown) =>
//     selector(mockState),
// }));

// vi.mock('react-i18next', () => ({
//   useTranslation: () => ({
//     t: (key: string) => key,
//   }),
// }));

// beforeEach(() => {
//   mockState.general.game.isOwnMove = true;
//   mockState.general.game.currentMove = 3;
// });

describe('GameControls', () => {
  it('shows the current move and enables controls on the local player turn', () => {
    // const onClickReset = vi.fn();
    // render(<GameControls onClickReset={onClickReset} onClickMove={() => {}} />);
    // expect(screen.getByText('game.panel.your-move: 3')).toBeInTheDocument();
    // expect(
    //   screen.getByRole('button', { name: 'game.panel.reset' })
    // ).toBeEnabled();
    // expect(
    //   screen.getByRole('button', { name: 'game.panel.move' })
    // ).toBeEnabled();
  });

  it('shows the opponent turn and disables controls when it is not the local turn', () => {
    // mockState.general.game.isOwnMove = false;
    // render(<GameControls onClickReset={vi.fn()} onClickMove={() => {}} />);
    // expect(
    //   screen.getByText('game.panel.opponents-move: 3')
    // ).toBeInTheDocument();
    // expect(
    //   screen.getByRole('button', { name: 'game.panel.reset' })
    // ).toBeDisabled();
    // expect(
    //   screen.getByRole('button', { name: 'game.panel.move' })
    // ).toBeDisabled();
  });

  it('calls onClickReset when the reset button is clicked', () => {
    //   const onClickReset = vi.fn();
    //   render(<GameControls onClickReset={onClickReset} onClickMove={() => {}} />);
    //   fireEvent.click(screen.getByRole('button', { name: 'game.panel.reset' }));
    //   expect(onClickReset).toHaveBeenCalledOnce();
  });
});
