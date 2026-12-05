import clsx from 'clsx';
import './GamePage.css';
import BoardCell from './boardCell/BoardCell';
import Checker from './boardCell/checker/Checker';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import useCellAlerts from '@/hooks/useCellAlerts';
import useCellTexts from '@/hooks/useCellTexts';

const startState: Array<{
  id: number;
  row: number;
  col: number;
  color: 'light' | 'dark';
  isAlert: boolean;
}> = Array.from({ length: 24 }, (_, index) => {
  const row = Math.floor(index / 4) + (index < 12 ? 0 : 2);
  const col = (index % 4) + (index < 12 ? 0 : 4);

  return {
    id: index,
    row,
    col,
    color: index < 12 ? 'dark' : 'light',
    isAlert: false,
  };
});

const initialSquares = Array.from({ length: 64 }, (_, index) => {
  const row = Math.floor(index / 8);
  const col = index % 8;

  return { row, col, key: index };
});

export default function GamePage() {
  // const squares = Array.from({ length: 64 }, (_, index) => {
  //   const row = Math.floor(index / 8);
  //   const col = index % 8;

  //   return <BoardCell row={row} col={col} key={index} onClick={onClickCell} />;
  // });

  const [checkers] = useState(startState);
  const [squares] = useState(initialSquares);
  const alerts = useCellAlerts();
  const [canClick, setCanClick] = useState(true);
  const cellTexts = useCellTexts();

  const onClickCell: (row: number, col: number) => void = (row, col) => {
    console.log(row, col);
    // const temp = [...squares];
    // const square = temp.find(item => item.row === row && item.col === col);

    // if (!square) return;

    // square.isAlert = !square.isAlert;

    // setSquare(temp);
    if (!canClick) return;
    setCanClick(false);

    cellTexts[row][col].setText(`${row} - ${col}`);
    alerts[row][col].callAlert(() => {
      setCanClick(true);
    });
  };

  const array = checkers.map(checker => (
    <Checker
      id={checker.id}
      row={checker.row}
      col={checker.col}
      color={checker.color}
      key={checker.id}
      onClick={onClickCell}
    />
  ));

  const boardCells = squares.map(square => (
    <BoardCell
      row={square.row}
      col={square.col}
      key={square.key}
      onClick={onClickCell}
      isAlert={alerts[square.row][square.col].isAlert}
      text={cellTexts[square.row][square.col].text}
    />
  ));

  const { t } = useTranslation();

  const opponentsMove = t('game.panel.opponents-move');
  const reset = t('game.panel.reset');
  const move = t('game.panel.move');

  return (
    <main>
      <div
        className={clsx(
          'visual-panel p-2',
          'flex items-center gap-2 flex-wrap justify-center'
        )}>
        <span className="grow text-center">{opponentsMove}: 1 / 40</span>
        <div className="flex gap-2">
          <button type="button" className="button px-2 py-1">
            {reset}
          </button>
          <button type="button" className="button px-2 py-1">
            {move}
          </button>
        </div>
      </div>
      <div
        className={clsx(
          'flex grow shrink basis-0',
          'min-w-0 min-h-0 mt-2',
          'justify-center items-center'
        )}>
        <div
          className={clsx(
            'visual-panel p-2',
            'flex grow shrink basis-0',
            'min-w-0 min-h-0',
            'justify-center items-center'
          )}>
          <div
            className={clsx(
              'grid grid-rows-8 grid-cols-8',
              'aspect-square w-[min(100%,calc(100dvh-10rem))]',
              'border-3 dark:border-white',
              'relative'
            )}
            role="grid"
            aria-label="Chess board">
            {boardCells}
            {array}
            {/* <div className="w-full h-full absolute">{array}</div> */}
          </div>
        </div>
      </div>
    </main>
  );
}
