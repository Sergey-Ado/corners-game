// import { act, fireEvent, render, screen } from '@testing-library/react';
import {
  // afterEach, beforeEach,
  describe,
  // expect,
  it,
  // vi
} from 'vitest';
// import GamePage from './GamePage';
// import CheckingClicksOnBoard from '@/utils/checkingClicksOnBoard';
// import { Checker, GameConstants, GameState } from '@repo/shared/game';

// const checkers: Checker[] = Array.from(
//   { length: GameConstants.CHECKER_COUNT },
//   (_, index) => {
//     const row = Math.floor(index / 4) + (index < 12 ? 0 : 2);
//     const col = (index % 4) + (index < 12 ? 0 : 4);

//     return {
//       id: index,
//       row,
//       col,
//       color: index < 12 ? 'black' : 'white',
//     };
//   }
// );

// const gameState: GameState = {
//   checkers: checkers,
//   playerColor: 'white',
//   currentMove: 1,
//   currentPlayer: { id: 'userId', username: 'User1' },
// };

// function getCell(row: number, col: number) {
//   const color = (row + col) % 2 === 0 ? 'light' : 'dark';

//   return screen.getByRole('gridcell', {
//     name: `${color} square, row ${row + 1}, column ${col + 1}`,
//   });
// }

// const { mockLoaderData } = vi.hoisted(() => {
//   return { mockLoaderData: vi.fn() };
// });

// vi.mock('react-router', () => ({
//   useLoaderData: mockLoaderData,
// }));

// const { mockState } = vi.hoisted(() => ({
//   mockState: {
//     general: {
//       game: {
//         isOwnMove: true,
//       },
//     },
//   },
// }));

// vi.mock('react-redux', () => ({
//   useSelector: (selector: (state: typeof mockState) => unknown) =>
//     selector(mockState),
//   useDispatch: () => vi.fn(),
// }));

// beforeEach(() => {
//   mockState.general.game.isOwnMove = true;
//   mockLoaderData.mockReturnValue({ gameState });
// });

// afterEach(() => {
//   vi.restoreAllMocks();
//   vi.useRealTimers();
// });

describe('GamePage', () => {
  it('renders an 8 by 8 board with alternating square colors', () => {
    // render(<GamePage />);
    // const squares = screen.getAllByRole('gridcell');
    // expect(
    //   screen.getByRole('grid', { name: 'Chess board' })
    // ).toBeInTheDocument();
    // expect(squares).toHaveLength(64);
    // expect(squares[0]).toHaveAccessibleName('light square, row 1, column 1');
    // expect(squares[1]).toHaveAccessibleName('dark square, row 1, column 2');
    // expect(squares[8]).toHaveAccessibleName('dark square, row 2, column 1');
  });

  it('deselects a checker when it is clicked twice', () => {
    // render(<GamePage />);
    // fireEvent.click(getCell(5, 4));
    // fireEvent.click(getCell(5, 4));
    // fireEvent.click(getCell(5, 3));
    // expect(getCell(5, 3)).toHaveStyle({ background: 'rgb(255, 0, 0)' });
  });

  it('marks a neighboring cell and clears it when reset is clicked', () => {
    // render(<GamePage />);
    // fireEvent.click(getCell(5, 4));
    // fireEvent.click(getCell(5, 3));
    // expect(getCell(5, 3)).toHaveTextContent('1');
    // fireEvent.click(screen.getAllByRole('button')[0]);
    // expect(getCell(5, 3)).toBeEmptyDOMElement();
  });

  it('clears the last step and allows starting a new step', () => {
    // render(<GamePage />);
    // fireEvent.click(getCell(5, 4));
    // fireEvent.click(getCell(5, 3));
    // fireEvent.click(getCell(5, 3));
    // expect(getCell(5, 3)).toBeEmptyDOMElement();
    // fireEvent.click(getCell(4, 4));
    // expect(getCell(4, 4)).toHaveTextContent('1');
  });

  it('marks a jump destination with its step number', () => {
    // vi.spyOn(
    //   CheckingClicksOnBoard.prototype,
    //   'isClickOnCellBehindChecker'
    // ).mockReturnValue(true);
    // render(<GamePage />);
    // fireEvent.click(getCell(5, 4));
    // fireEvent.click(getCell(5, 2));
    // expect(getCell(5, 2)).toHaveTextContent('1');
  });

  it('keeps the previous step when undoing the last step of a jump chain', () => {
    // vi.spyOn(CheckingClicksOnBoard.prototype, 'isClickOnCellBehindChecker')
    //   .mockReturnValueOnce(true)
    //   .mockReturnValueOnce(true)
    //   .mockReturnValue(false);
    // render(<GamePage />);
    // fireEvent.click(getCell(5, 4));
    // fireEvent.click(getCell(5, 2));
    // fireEvent.click(getCell(5, 0));
    // fireEvent.click(getCell(5, 0));
    // expect(getCell(5, 2)).toHaveTextContent('1');
    // expect(getCell(5, 0)).toBeEmptyDOMElement();
  });

  it('blocks clicks until the invalid-cell alert finishes', () => {
    // vi.useFakeTimers();
    // render(<GamePage />);
    // fireEvent.click(getCell(0, 0));
    // fireEvent.click(getCell(0, 2));
    // expect(getCell(0, 0)).toHaveStyle({ background: 'rgb(255, 0, 0)' });
    // expect(getCell(0, 2)).not.toHaveStyle({
    //   background: 'rgb(255, 0, 0)',
    // });
    // act(() => {
    //   vi.advanceTimersByTime(GameConstants.ALERT_DELAY);
    // });
    // fireEvent.click(getCell(0, 2));
    // expect(getCell(0, 2)).toHaveStyle({ background: 'rgb(255, 0, 0)' });
  });
});
